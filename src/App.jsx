import  gsap from 'gsap'

import {ScrollTrigger, SplitText} from "gsap/all";

gsap.registerPlugin(ScrollTrigger, SplitText);

import React from 'react'

const App = () => {
    return (
        <div className="flex-center">

            <h1 className="text-xl font-bold text-gray-400">
                 Hello World

            </h1>
        </div>
    )
}
export default App
