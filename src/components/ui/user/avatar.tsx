import Image from "next/image";
import { FaUser } from "react-icons/fa";

interface PropsAvatar {
	url?: string;
	email?: string;
	width: number;
	height: number;
}
const UserAvatar = (props: PropsAvatar) => {
	return (
		<>
			{props.url ? (
				<Image
					src={props?.url}
					alt={props?.email || "User"}
					width={props.width}
					height={props.width}
					className="rounded-full object-cover"
				/>
			) : (
				<FaUser className="w-5 h-5" />
			)}
		</>
	);
};

export default UserAvatar;
