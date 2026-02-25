import { motion } from "framer-motion";
import ThemeToggle from "../extra/ThemeToggle";
import RefreshButton from "../extra/RefreshButton";

export default function Header(){
    return(
        <motion.div
        initial={{y:-40, opacity:0}}
        animate={{y:0, opacity:1}}
        className="card"
        style={{display:"flex", justifyContent:"space-between"}}>
            <h2>Analytic Dashboard</h2>
            <div style={{display:"flex", gap:10}}>
                <RefreshButton/>
                <ThemeToggle/>
            </div>
        </motion.div>
    );
}