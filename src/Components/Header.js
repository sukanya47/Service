import { useState, useContext } from "react";
import logo from "../Photos/Logo.png";
import { context } from "../context";
import {  useNavigate } from "react-router-dom";

export default function Header() {
  const [isToggled, setIsToggled] = useState(false);
  const { theme, setTheme } = useContext(context);
  const navigate = useNavigate();
  const handleToggle = () => {
    const root = document.documentElement;
    setIsToggled(!isToggled);
    if (isToggled === true) {
      setTheme("green")
      console.log(theme);
      root.style.setProperty("--main-color","linear-gradient(135deg, #4f46e5 , #a855f7 )")
      root.style.setProperty("--textcolor","white")
    } else {
      setTheme("blue")
      console.log(theme);
      root.style.setProperty("--textcolor","black")
      root.style.setProperty("--main-color"," linear-gradient(135deg, #DAFF7D , #B2EE9B)")
    }
  }; 
  return (
    <div
      style={{
        alignItems: "center",
        display: "flex",
        justifyContent: "space-between",
        borderBottom: "1px solid lightgray",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          padding: "5px",
          borderRadius: "5px",
        }}
      >
        <span>
          <img
            style={{ width: "30px", height: "30px" }}
            src={logo}
            alt="Not Found"
          ></img>
        </span>
        <span onClick={()=> navigate("/Home")} style={{cursor:"pointer"}}>Service Provider</span>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
          fontSize: "14px",
          cursor: "pointer",
        }}
      >
        <span>
          <label class="switch">
            <input
              type="checkbox"
              checked={isToggled}
              onChange={handleToggle}
            />
            <span class="slider"></span>
          </label>
        </span>
        <span onClick={()=> navigate("/Help")}>Help ?</span>
      </div>
    </div>
  );
}
