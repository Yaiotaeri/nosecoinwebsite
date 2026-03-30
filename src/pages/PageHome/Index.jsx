import MyMenu from "../../components/MyMenu/Index"
import OneSection from "../../components/OneSection/Index"
import SecSection from "../../components/SecSection/Index"
import BuySection from "../../components/BuySection/Index"
import Tokenomics from "../../components/Tokenomics/Index"
import Community from "../../components/Community/Index"
export default function PageHome(){

    return(
       
         <div className="h-screen overflow-y-scroll snap-y snap-mandatory">

      <MyMenu/>
      <OneSection/>
      <SecSection/>
      <BuySection/>
      <Tokenomics/>
      <Community/>

    </div>

        
    )
}