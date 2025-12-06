import { useState, useEffect } from 'react'
import Layout from './components/Layout'
import SplitPane from './components/SplitPane'
import Header from './components/Header'
import DialogBox from './components/DialogBox'
import VisualPanel from './components/VisualPanel'
import MovieOverlay from './components/MovieOverlay'
import PrintRecipe from './components/PrintRecipe'
import Footer from './components/Footer'
import { getScript, STEPS_ORDER } from './logic/script'
import { processUserMessage } from './logic/chatbot'

function App() {
  const [language, setLanguage] = useState('de')
  const [currentStepId, setCurrentStepId] = useState('initial')
  const [pizzaType, setPizzaType] = useState('default')

  // Current Script step
  const currentStepData = getScript(pizzaType)[currentStepId]

  // Image & History State
  const [currentImagePrompt, setCurrentImagePrompt] = useState(currentStepData.imagePrompt)
  const [currentImageUrl, setCurrentImageUrl] = useState('')
  const [imageHistory, setImageHistory] = useState([])
  const [showMovie, setShowMovie] = useState(false)

  // Generate URL when prompt changes
  useEffect(() => {
    const enhancedPrompt = `${currentImagePrompt}, photorealistic, high quality, 4k, cinematic lighting`;
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(enhancedPrompt)}?width=1024&height=1024&nologo=true&seed=${Math.floor(Math.random() * 10000)}`;
    setCurrentImageUrl(url);

    // Add to history with metadata
    setImageHistory(prev => [
      ...prev,
      {
        url,
        caption: currentStepData.text[language], // Use the spoken text as caption for narrative
        stepTitle: currentStepData.imageAlt,
        timestamp: Date.now()
      }
    ]);

  }, [currentImagePrompt]) // Trigger ONLY when semantic prompt changes

  // Reset prompt when step changes or pizza type changes
  useEffect(() => {
    // Only update if the step actually dictates a new prompt that is different?
    // Simplified: Always sync to step default on step change
    setCurrentImagePrompt(currentStepData.imagePrompt)
  }, [currentStepId, pizzaType])

  const nextStep = () => {
    if (currentStepData.next) {
      setCurrentStepId(currentStepData.next)
    } else {
      setCurrentStepId('initial')
    }
  }

  // Footer Features
  const handlePrint = () => {
    window.print();
  }

  const handleMovie = () => {
    setShowMovie(true);
  }

  const handleUserMessage = async (msg) => {
    // Return a promise that resolves to the text
    const { text, action } = await processUserMessage(msg, currentStepId, { pizzaType, language })

    if (action) {
      if (action.type === 'SET_PIZZA_TYPE') setPizzaType(action.value)
      if (action.type === 'NEXT_STEP') nextStep()
      if (action.type === 'UPDATE_PROMPT') {
        setCurrentImagePrompt(prev => prev + action.value)
      }
      if (action.type === 'REPLACE_PROMPT') {
        setCurrentImagePrompt(action.value)
      }
    }

    return text[language]
  }

  return (
    <Layout>
      <Header language={language} setLanguage={setLanguage} />
      <main className="main-content">
        <SplitPane>
          <DialogBox
            language={language}
            stepData={currentStepData}
            onNext={nextStep}
            onUserMessage={handleUserMessage}
          />
          <VisualPanel imageUrl={currentImageUrl} prompt={currentImagePrompt} />
        </SplitPane>

        {showMovie && (
          <MovieOverlay
            images={imageHistory}
            onClose={() => setShowMovie(false)}
          />
        )}
      </main>
      <Footer language={language} onPrint={handlePrint} onMovie={handleMovie} />
      <PrintRecipe pizzaType={pizzaType} language={language} />
    </Layout>
  )
}

export default App
