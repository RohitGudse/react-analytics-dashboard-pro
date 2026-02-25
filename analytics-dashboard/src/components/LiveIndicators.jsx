import {useLiveUpdate} from "../hooks/useLiveUpdate";

export default function LiveIndicator(){
    const live=useLiveUpdate();
    return <div>Live Update: {live? "ON": "OFF"}</div>
}