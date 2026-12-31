import { useState } from 'react';



function Header(){
     const [isFlipped, setIsFlipped] = useState(false);

    function flipCard(){
        setIsFlipped(!isFlipped);
        console.log("card flipped", isFlipped, setIsFlipped);
        return setIsFlipped;
    }

    return(
        
            <header className="header-icon">
            
            <h1>Why is Calculus so important?</h1>
            <p>By Milind</p>
            <h2><em>Calculus: Founded by Isaac Newton and Gottfried Leibniz</em></h2>
            <p>Welcome to Calculus!!</p>
            <p>Let's start with a quick question</p>

                <div className="card" onClick={flipCard}>
                    <p className="question">What is the derivative of x²?</p>
                    <p className="answer">{isFlipped ? "2x": "Reveal answer"}</p>

                
    
             

                </div>
            <p>So, why is it important? It mainly helps simplify some large mathematical calculations and gives mathematicians or us to just do calculations in a more systematic way, which has proved to be efficient with the advancement of maths in the recent years </p>

        
        </header>   


         );
}

export default Header;