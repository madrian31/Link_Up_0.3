import CalendarView from "../../components/CalendarView";
import MonthNavigation from "../../components/MonthNavigator";

export default function Calendar() {
    return (
        <div className="container-fluid">
            <div className="row">
                <div className="col-12">
                    <h1>Calendar</h1>
                    <CalendarView />
                </div>
            </div>
        </div>
    );
}