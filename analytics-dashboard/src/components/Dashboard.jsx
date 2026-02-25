import { motion } from "framer-motion";
import Header from "./Header";
import FiltersPanel from "./FiltersPanel";
import ChartsSection from "./ChartsSection";
import StatCard from "./StatCard";
import Loader from "./Loader";
import LiveIndicator from "./LiveIndicator";
import { useData } from "../hooks/useData";

export default function Dashboard() {
    const { data, loading } = useData();

    if (loading) return <Loader />;
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid"
            style={{ padding: 20 }}
        >
<Header/>
<LiveIndicator/>
<FiltersPanel/>

<div className="grid" style={{gridTemplateColums:"repeat(3, 1fr)"}}>
    <StatCard title="Revenue" value={data.total}/>
    <StatCard title="Users" value={data.users}/>
    <StatCard title="Growth" value={data.growth+"%"}/>
</div>

<ChartsSection data={data.chart}/>

        </motion.div>
    )
}