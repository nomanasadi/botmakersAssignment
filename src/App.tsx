import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import Competition from './components/Competition'
import UserJourney from './components/UserJourney'
import WhatIsBotLeague from './components/WhatIsBotLeague'
import Categories from './components/Categories'
import CompetitionDisciplines from './components/CompetitionDisciplines.'
import WhyRegister from './components/WhyRegister'
import Footer from './components/Footer'
import Sponsors from './components/Sponsors'
import JoinEcosystem from './components/JoinEcosystem'



const App = () => {


  return (
    <div>
     <Navbar/>
     <HeroSection/>
     {/* <CompetitionCard title={title} date={date} location={location}/> */}
     <Competition/>
     <UserJourney/>
     <WhatIsBotLeague/>
     <Categories/>
     <CompetitionDisciplines/>
     <WhyRegister/>
     <JoinEcosystem/>
     <Sponsors/>
     <Footer/>
    </div>
  )
}

export default App
