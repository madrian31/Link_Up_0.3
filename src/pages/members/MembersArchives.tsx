
import MembersTable from "../../components/MembersTable";

export default function MembersArchives() {
    return (
        <div>
            <h1>Members Archives</h1>
            <MembersTable isArchived={true} />
        </div>
    );
}