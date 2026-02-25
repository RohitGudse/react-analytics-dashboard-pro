import { PieChart, Pie, Tooltip, ResponsiveContainer } from "recharts";
import AnimatedWrapper from "../extra/AnimatedWrapper";

export default ({ data }) => {
    <AnimatedWrapper>
        <div className="card" style={{ height: 300 }}>
            <ResponsiveContainer>
                <PieChart>
                    <Pie data={data} datakey="value" nameKey="name" />
                    <Tooltip />
                </PieChart>
            </ResponsiveContainer>
        </div>
    </AnimatedWrapper>
}