import MemberForm from "../../components/Members/MemberForm";
import { useParams } from "react-router-dom";

export default function MembersForm() {
  const { id } = useParams();

  return <MemberForm memberId={id} />;
}