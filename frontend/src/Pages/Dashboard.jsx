import ShowpostPublically from './showPublic';
import Sidebar from './sidebar';
import style from "../Styling/my-style.module.css";

function Dashboard(){
    return(
        <div className={style.dashboardContainer}>
            <Sidebar />
        <div className={style.mainContent}>
            <ShowpostPublically />
            </div>
        </div>
    )
}

export default Dashboard;