import {motion} from "framer-motion";
export default ({Children})=>(
    <motion.div initial={{opacity:0, scale:.9}} animate={{opacity:1, scale:1}}>
        {Children}
    </motion.div>
);