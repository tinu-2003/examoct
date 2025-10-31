import Carousel from 'react-bootstrap/Carousel';

import Header from '../components/Header'
import Footer from '../components/Footer';

function LandingPage() {
  return (
   <>
   <Header/>
    
       <Carousel >
      <Carousel.Item>
       <img src="https://img.freepik.com/premium-vector/world-map-with-colored-markers-collection-map-pointers-with-world-map_349999-914.jpg" alt="find-img" width={'100%'} height={'700px'} />
      
      </Carousel.Item>
      <Carousel.Item>
       <img src="https://i.pinimg.com/1200x/27/14/3e/27143e2013e749f34f704783e9827aa8.jpg" alt="find-age" width={'100%'} height={'700px'}/>
      
      </Carousel.Item>
      <Carousel.Item>
      <img src="https://i.pinimg.com/1200x/be/6c/4c/be6c4cbf898d9399f2ff6d807606d5eb.jpg" alt="countries" width={'100%'} height={'700px'}/>
     
      </Carousel.Item>
    </Carousel>
    

    <Footer/>
    </>
  
  )
}

export default LandingPage