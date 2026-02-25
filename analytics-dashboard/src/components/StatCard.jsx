import {motion} from "framer-motion";

export default function StatCard({title, values}){
    return(
        <motion.div whileHover={{scale:1.05}} className="card">
            <h4>{title}</h4>
            <h2>{value}</h2>
        </motion.div>
    )
}