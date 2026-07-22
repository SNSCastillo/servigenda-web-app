import axios from "axios";

const api = axios.create({
	baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
	withCredentials: true,
	onUploadProgress: ({
		loaded,
		total,
		progress,
		bytes,
		estimated,
		rate,
		upload = true,
	}) => {
		// Usos prácticos
		// setProgress(Math.round(progress * 100));
		console.table({
			loaded,
			total,
			progress,
			bytes,
			estimated,
			rate,
			upload,
		});
	},
});
export default api;
