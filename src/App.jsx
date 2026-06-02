
import './App.css'
import Header from './components/header/header'
import MainScreen from './components/parts/mainScreen/mainScreen'
import Services from './components/parts/services/services'
import ChooseUs from './components/parts/chooseUs/chooseUs'
import HowWeWork from './components/parts/howWeWork/howWeWork'
import CasesWorks from './components/parts/casesWorks/casesWorks'
import Equipment from './components/parts/equipment/equipment'
import Reviews from './components/parts/reviews/reviews'

function App() {

  return (
    <div className='app'>
      <Header />
      <main className='main'>
        <div className='container'>
          <MainScreen />
        </div>

        <hr className='full-line' />

        <section className='servicesSection'>
          <div className='container'>
            <Services />
          </div>
          <hr className='full-line' />
        </section>

        <div className='container'>
          <ChooseUs />
        </div>

        <section className='howWeWorkSection'>
          <div className='container'>
            <HowWeWork />
          </div>
        </section>

        <div className='container'>
          <CasesWorks />
        </div>

        <hr className='full-line' />

        <section className='equipmentSection'>
          <div className='container'>
            <Equipment />
          </div>
          <hr className='full-line' />
        </section>

        <div className='container'>
          <Reviews />
        </div>
        <hr className='full-line' />

      </main>
      <footer>fffbfgbfbg</footer>
    </div>
  )
}

export default App
