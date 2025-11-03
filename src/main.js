import App from './App.svelte'
import home from './home.svelte'
import BasicCards from './BasicCards.svelte'
const app = new BasicCards({
  target: document.getElementById('app')
  // target: document.getElementById('home')
})

export default app
