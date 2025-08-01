import { useState } from "react";
import { HashLink as Link } from "react-router-hash-link";

export default function NavBar() {

    const [isBurgerBtnClicked, setIsBurgerBtnClicked] = useState(false);

    function burgerBtnClick() {
        console.log("Burger!");

        if (!isBurgerBtnClicked) {
            setIsBurgerBtnClicked(true);
        }
        else {
            setIsBurgerBtnClicked(false);
        }

    }

    return (
        <nav id="home" className="bg-[#252044] flex flex-row items-center justify-around py-[20px] w-full fixed z-10 top-0">

            <div className="flex flex-row justify-center gap-[30px]">
                <Link to="#main" className="max-[1024px]:hidden hover:underline hover:underline-offset-[10px] hover:text-orange-400 text-[1.3rem] font-poppins text-white tracking-wide">Main</Link>
                <Link to="#skills" className="max-[1024px]:hidden hover:underline hover:underline-offset-[10px] hover:text-orange-400 text-[1.3rem] font-poppins text-white tracking-wide">Skills</Link>
                <Link to="#projects" className="max-[1024px]:hidden hover:underline hover:underline-offset-[10px] hover:text-orange-400 text-[1.3rem] font-poppins text-white tracking-wide">Projects</Link>

                <div className="max-[1024px]:block hidden" onClick={burgerBtnClick}>
                    <div className={"max-[480px]:my-[7px] max-[480px]:mx-[0px] max-[480px]:w-[30px] max-[480px]:h-[2px] max-[1024px]:my-[10px] max-[1024px]:w-[50px] max-[1024px]:h-[2px]" + (isBurgerBtnClicked ? " bg-orange-400 duration-[0.4s] translate-x-[0px] max-[480px]:translate-y-[9px] max-[1024px]:translate-y-[5px] rotate-[-45deg]" : " bg-white duration-[0.4s] translate-x-[0px] translate-y-[0px] rotate-[0deg]")}></div>

                    <div className={isBurgerBtnClicked ? "opacity-0 my-[7px] mx-[0px] max-[480px]:w-[30px] max-[480px]:h-[2px] bg-white duration-[0.4s]" : "opacity-100 my-[7px] mx-[0px] max-[480px]:w-[30px] max-[480px]:h-[2px] max-[1024px]:w-[50px] max-[1024px]:h-[2px] bg-white duration-[0.4s]"}></div>

                    <div className={"max-[480px]:my-[7px] max-[480px]:mx-[0px] max-[480px]:w-[30px] max-[480px]:h-[2px] max-[1024px]:my-[10px] max-[1024px]:w-[50px] max-[1024px]:h-[2px]" + (isBurgerBtnClicked ? " bg-orange-400 duration-[0.4s] translate-x-[0px] max-[480px]:translate-y-[-9px] max-[1024px]:translate-y-[-5px] rotate-[45deg]" : " bg-white duration-[0.4s] translate-x-[0px] translate-y-[0px] rotate-[0deg]")}></div>
                </div>
            </div>

            <div className={"bg-[#252044] border-1 border-white rounded-[3%] mr-[10px] max-[480px]:h-[190px] max-[480px]:w-[120px] max-[768px]:h-[220px] max-[768px]:w-[160px] max-[1024px]:h-[240px] max-[1024px]:w-[180px] max-[1024px]:flex hidden absolute flex-col justify-center items-center gap-[25px] ease-in-out duration-[0.5s] " + (isBurgerBtnClicked ? "max-[480px]:top-[120px] max-[480px]:right-[10px] max-[768px]:top-[130px] max-[768px]:right-[10px] max-[1024px]:top-[130px] max-[1024px]:right-[10px]" : "max-[480px]:top-[120px] max-[480px]:right-[-100%] max-[768px]:top-[130px] max-[768px]:right-[-100%] max-[1024px]:top-[130px] max-[1024px]:right-[-100%]")}>

                <Link to="#about" className="hover:underline hover:underline-offset-[3px] hover:text-orange-400 max-[480px]:text-[1.1rem] max-[768px]:text-[1.3rem] max-[1024px]:text-[1.4rem] text-white duration-[0.2s]">Main</Link>

                <Link to="#skills" className="hover:underline hover:underline-offset-[3px] hover:text-orange-400 max-[480px]:text-[1.1rem] max-[768px]:text-[1.3rem] max-[1024px]:text-[1.4rem] text-white duration-[0.2s]">Skills</Link>

                <Link to="#projects" className="hover:underline hover:underline-offset-[3px] hover:text-orange-400 max-[480px]:text-[1.1rem] max-[768px]:text-[1.3rem] max-[1024px]:text-[1.4rem] text-white duration-[0.2s]">Projects</Link>

            </div>
        </nav>
    )
}