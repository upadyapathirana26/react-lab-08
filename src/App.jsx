import './App.css'


import NavBar from './components/NavBar'
import Greeting from './components/Greeting'
import Banner from './components/Banner'
import Card from './components/Card'
import Button from './components/Button'
import Testimonial from './components/Testimonial'
import Footer from './components/Footer'

function App() {
  return (
    <div>
      <NavBar />
      <Greeting />
      <Banner />
      <Card />
      <Button text="Learn More" />
      <Testimonial />
      <Footer />
    </div>
  )
}

export default App