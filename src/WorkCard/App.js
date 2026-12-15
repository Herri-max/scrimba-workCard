import Info from './Component/Info';
import About from './Component/About';
import Interests from './Component/Interests';
import Footer from './Component/Footer';
import profil from './Profil_test.png';
import './App.css'

export default function App() {
    return (
        <div className='card'>
            <img src={profil} className='card-img' alt='Profil image'/>
            <Info/>
            <About/>
            <Interests/>
            <Footer/>
        </div>
    )
}