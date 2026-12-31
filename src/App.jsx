import Card from './Components/Card/Card'
import './App.css'

function App() {

  return (
    <>
     <main className="container d-flex justify-content-evenly pt-5">
      <Card name="Shoes" img="https://www.campusshoes.com/cdn/shop/files/TAIL_22G-13509_WHITE-LGREY_01.webp?v=1791799554" />
      <Card name="Wallet" img="https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/M89636s.jpg?im=Resize,width=750"/>
      <Card name="Cloths" img="https://rukmini1.flixcart.com/image/1500/1500/xif0q/cloth-dryer-stand/v/p/t/30-multipurpose-clothes-rack-with-bottom-shelf-closet-organizer-enriched-2-original-imahg7ydfgxvgdek.jpeg?q=70"
      />
    </main>
    </>
  )
}

export default App
