import Header from "./components/header";
import DrawArea from "./components/draw-area";
import Canvas from "./components/canvas";
function AppLayout(){
    return (
        <>
            <div className="flex-col w-full h-full">
                {/* <Header /> */}
                <div className="flex flex-row">
                    <DrawArea />
                </div>
            </div>
        </>
    )
}

export default AppLayout;