import { HashLink as Link } from "react-router-hash-link";
import DemonHunterPic from "/src/assets/images/Demon Hunter.PNG";
import FutureInRuinsPic from "/src/assets/images/Future In Ruins.PNG";
import HowIApplyPic from "/src/assets/images/How I apply 1.PNG";
import RainingColorsPic from "/src/assets/images/Raining Colors.PNG";
import ZombieHunterPic from "/src/assets/images/Zombie Hunter.PNG";

export default function Main() {
    return (
        <div>
            <main id="main" className=" w-full h-[900px] bg-[url('/src/assets/images/HeaderImage4.jpg')] bg-cover bg-center flex flex-col justify-center items-center gap-10">
                <p className="max-[476px]:text-[1.7rem] text-white text-[2.5rem] font-semibold">Hi, I am Carl</p>
                <p className="max-[476px]:text-[1.8rem] text-white text-[3rem] font-bold">A Game Developer</p>
            </main>

            <section className="bg-[#252044] w-full h-[200px] flex flex-row justify-center items-center">
                <p className="max-[476px]:text-[1.2rem] text-white text-[3.7rem] font-bold uppercase">Work, I can do for <span className="max-[476px]:text-[2rem] text-[4.5rem]">you</span></p>
            </section>

            <section id="skills" className="max-[476px]:h-[1280px] pt-[100px] bg-[#342985] w-full h-[850px] flex flex-col justify-start items-center">
                <p className="max-[476px]:text-[1.8rem] text-white text-[2.5rem] font-bold uppercase">Skills</p>

                <div className="mt-[80px] flex-wrap flex flex-row justify-center gap-50">

                    <div className="max-[476px]:justify-center max-[476px]:items-center flex-wrap flex flex-col gap-10">
                        <p className="max-[476px]:text-[1.2rem] text-[2rem] text-white font-semibold">C#</p>
                        <p className="max-[476px]:text-[1.2rem] text-[2rem] text-white font-semibold">Html5</p>
                        <p className="max-[476px]:text-[1.2rem] text-[2rem] text-white font-semibold">Css3</p>
                        <p className="max-[476px]:text-[1.2rem] text-[2rem] text-white font-semibold">Tailwind</p>
                        <p className="max-[476px]:text-[1.2rem] text-[2rem] text-white font-semibold">React</p>
                        <p className="max-[476px]:text-[1.2rem] text-[2rem] text-white font-semibold">Visual Studio</p>
                    </div>

                    <div className="max-[476px]:justify-center max-[476px]:items-center flex-wrap flex flex-col gap-10">
                        <p className="max-[476px]:text-[1.2rem] text-[2rem] text-white font-semibold">Vs Code</p>
                        <p className="max-[476px]:text-[1.2rem] text-[2rem] text-white font-semibold">Unity Engine</p>
                        <p className="max-[476px]:text-[1.2rem] text-[2rem] text-white font-semibold">Blender</p>
                        <p className="max-[476px]:text-[1.2rem] text-[2rem] text-white font-semibold">Git</p>
                        <p className="max-[476px]:text-[1.2rem] text-[2rem] text-white font-semibold">GitHub</p>
                        <p className="max-[476px]:text-[1.2rem] text-[2rem] text-white font-semibold">SourceTree</p>
                    </div>

                </div>
            </section>

            <section id="projects" className="pt-[100px] pb-[100px] bg-[#d3843f] w-full flex flex-col justify-start items-center">
                <p className="max-[476px]:text-[1.8rem] text-white text-[2.5rem] font-bold uppercase">Projects</p>

                <div className="mt-[100px] w-full flex flex-wrap flex-row justify-center items-center gap-40">
                    <div className="max-[476px]:w-[280px] max-[476px]:h-[450px] bg-white w-[380px] h-[550px] relative rounded-[10px] flex flex-col justify-start items-start">
                        <img src={FutureInRuinsPic} alt="game screenshot" className="max-[476px]:h-[180px] w-full h-[220px] object-cover rounded-t-[10px]" />

                        <p className="max-[476px]:text-[1rem] mt-[20px] mx-[20px] text-[1.1rem] text-black font-semibold">Future in Ruins</p>

                        <p className="max-[476px]:text-[0.75rem] mt-[10px] mx-[20px] text-justify text-[0.9rem] text-gray-900">Welcome to Future In Ruins, a platformer game where you play the role of an explorer who has dived into a long-forgotten research facility in order to recover the secrets of a glorious past. What challenges awaits you amongst the rubble? What long forgotten relics will you find along the way?
                        </p>

                        <button onClick={() => {
                            window.location.href = "https://car98k.itch.io/future-in-ruins";
                        }} className="max-[476px]:w-13 max-[476px]:h-8 max-[476px]:text-[0.8rem] max-[476px]:bottom-5 hover:cursor-pointer m-auto mt-[20px] absolute bottom-10 left-0 right-0 bg-green-500 w-20 h-10 rounded-[5px] text-gray-800 font-semibold">View</button>
                    </div>

                    <div className="max-[476px]:w-[280px] max-[476px]:h-[450px] bg-white w-[380px] h-[550px] relative rounded-[10px] flex flex-col justify-start items-start">
                        <img src={DemonHunterPic} alt="game screenshot" className="max-[476px]:h-[180px] w-full h-[220px] object-cover rounded-t-[10px]" />

                        <p className="max-[476px]:text-[1rem] mt-[20px] mx-[20px] text-[1.1rem] text-black font-semibold">Demon Hunter</p>

                        <p className="max-[476px]:text-[0.75rem] mt-[10px] mx-[20px] text-justify text-[0.9rem] text-gray-900">In this first-person arcade shooter, You are a lone hunter with a simple goal to eradicate demons lurking the village. Help the village get rid of those monsters.</p>

                        <button onClick={() => {
                            window.location.href = "https://car98k.itch.io/demon-hunter";
                        }} className="max-[476px]:w-13 max-[476px]:h-8 max-[476px]:text-[0.8rem] max-[476px]:bottom-5 hover:cursor-pointer m-auto mt-[20px] absolute bottom-10 left-0 right-0 bg-green-500 w-20 h-10 rounded-[5px] text-gray-800 font-semibold">View</button>
                    </div>

                    <div className="max-[476px]:w-[280px] max-[476px]:h-[450px] bg-white w-[380px] h-[550px] relative rounded-[10px] flex flex-col justify-start items-start">
                        <img src={HowIApplyPic} alt="game screenshot" className="max-[476px]:h-[180px] w-full h-[220px] object-cover rounded-t-[10px]" />

                        <p className="max-[476px]:text-[1rem] mt-[20px] mx-[20px] text-[1.1rem] text-black font-semibold">How I apply</p>

                        <p className="max-[476px]:text-[0.75rem] mt-[10px] mx-[20px] text-justify text-[0.9rem] text-gray-900">How I apply is a simple game wherein you are an aspiring applicant who wants to try diving into the game development industry. Your job is simple. Finish the tasks given by the hr. It acts as the screening for the employees. Complete the tasks and you will be able to meet the boss.</p>

                        <button onClick={() => {
                            window.location.href = "https://car98k.itch.io/how-i-apply";
                        }} className="max-[476px]:w-13 max-[476px]:h-8 max-[476px]:text-[0.8rem] max-[476px]:bottom-5 hover:cursor-pointer m-auto mt-[20px] absolute bottom-10 left-0 right-0 bg-green-500 w-20 h-10 rounded-[5px] text-gray-800 font-semibold">View</button>
                    </div>

                    <div className="max-[476px]:w-[280px] max-[476px]:h-[450px] bg-white w-[380px] h-[550px] relative rounded-[10px] flex flex-col justify-start items-start">
                        <img src={RainingColorsPic} alt="game screenshot" className="max-[476px]:h-[180px] w-full h-[220px] object-cover rounded-t-[10px]" />

                        <p className="max-[476px]:text-[1rem] mt-[20px] mx-[20px] text-[1.1rem] text-black font-semibold">Raining Colors</p>

                        <p className="max-[476px]:text-[0.75rem] mt-[10px] mx-[20px] text-justify text-[0.9rem] text-gray-900">It is raining. Avoid the other colors except for black. Hold the left or right side of your screen to move "Box" left and right.</p>

                        <button onClick={() => {
                            window.location.href = "https://car98k.itch.io/raining-colors";
                        }} className="max-[476px]:w-13 max-[476px]:h-8 max-[476px]:text-[0.8rem] max-[476px]:bottom-5 hover:cursor-pointer m-auto mt-[20px] absolute bottom-10 left-0 right-0 bg-green-500 w-20 h-10 rounded-[5px] text-gray-800 font-semibold">View</button>
                    </div>

                    <div className="max-[476px]:w-[280px] max-[476px]:h-[450px] bg-white w-[380px] h-[550px] relative rounded-[10px] flex flex-col justify-start items-start">
                        <img src={ZombieHunterPic} alt="game screenshot" className="max-[476px]:h-[180px] w-full h-[220px] object-cover rounded-t-[10px]" />

                        <p className="max-[476px]:text-[1rem] mt-[20px] mx-[20px] text-[1.1rem] text-black font-semibold">Zombie Hunter</p>

                        <p className="max-[476px]:text-[0.75rem] mt-[10px] mx-[20px] text-justify text-[0.9rem] text-gray-900">Play as the hunter while you battle the horde of zombies in a forest. Try to survive as much as you can to gain the highest score.</p>

                        <button onClick={() => {
                            window.location.href = "https://car98k.itch.io/zombie-hunter-endless";
                        }} className="max-[476px]:w-13 max-[476px]:h-8 max-[476px]:text-[0.8rem] max-[476px]:bottom-5 hover:cursor-pointer m-auto mt-[20px] absolute bottom-10 left-0 right-0 bg-green-500 w-20 h-10 rounded-[5px] text-gray-800 font-semibold">View</button>
                    </div>

                </div>

            </section>

            <footer className="bg-[#252044] w-full h-[120px] flex flex-col justify-center items-center gap-4">
                <p className="max-[476px]:text-[1rem] text-[1.2rem] text-white">Project by Carl \m/</p>
                <p className="max-[476px]:text-[1rem] text-[1.2rem] text-white">&copy; 2024</p>
            </footer>

        </div>

    )
}