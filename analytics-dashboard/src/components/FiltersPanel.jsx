import { motion } from "framer-motion";
import { useFilter } from "../hooks/useFilter";

export default function FiltersPanel(){
    const {range, setRange}=useFilter();

    return(
        <motion.div layout className="card">
            <label>Date Range:</label>
            <select value={range} onChange={e=>setRange(e.target.value)}>
                <option>7d</option>
                <option>30d</option>
                <option>1y</option>
            </select>
        </motion.div>
    );
}