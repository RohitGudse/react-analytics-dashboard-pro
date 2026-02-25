import { LineChart,Line,XAxis,YAxis,Tooltip,ResponsiveContainer } from "recharts";
import AnimatedWrapper from "../extra/AnimatedWrapper";

export default ({data})=>(
  <AnimatedWrapper>
    <div className="card" style={{height:300}}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <XAxis dataKey="name"/>
          <YAxis/>
          <Tooltip/>
          <Line dataKey="value" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </AnimatedWrapper>
);