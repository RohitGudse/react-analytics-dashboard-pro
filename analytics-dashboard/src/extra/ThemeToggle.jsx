import {useTheme} from "../hooks/useTheme";

export default ()=>{
    const {toggle}=useTheme();
    return <button onClick={toggle}> Theme</button>;
};