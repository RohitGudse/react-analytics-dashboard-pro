import LineChartView from "./LineChartView";
import BarChartView from "./BarChartView";
import PieChartView from "./PieChartView";
import ExportButton from "../extra/ExportButton";

export default function ChartsSection({data}){
    return(
        <div className="grid" style={{gridTemplateColumns:"2fr 1fr"}}>
            <LineChartView data={data}/>
            <BarChartView data={data}/>
            <PieChartView data={data}/>
            <ExportButton/>
        </div>
    )
}