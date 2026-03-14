import {Book} from 'lucide-react'

function card(props) {
 return(
    

        <div className="card">
            <div className="top">
               <img src="https://imgs.search.brave.com/RMOZ4iWTIWxmPoRZ7hbmtxyGH7ZlruOIK_ADLlXWVQk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDc3NzEy/MjQucG5n" alt=""/>
               <button> save <Book /> </button>
            </div>
            <div className="center">
              <h3>{props.name} <span> {props.posted}</span></h3>
              <h3>{props.post}</h3>
              <div className="tag">
                <h4> {props.tag1}</h4>
                <h4>{props.tag2}</h4>
              </div>
              
            </div>
            <div className="bottom">
             
                <div>
                   <h3>{props.pay}</h3>
                   <p>{props.loc}</p>
                 </div>

            

             </div>
        </div>
 );
}
export default card