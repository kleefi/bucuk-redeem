const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
const participants = "tb_form";

export const getParticipants = async () => {
  const res = await fetch(`${BASE_URL}/${participants}`);
  return res.json();
};

export const getParticipant = async (id) => {};
export const postParticipant = async () => {};
export const editParticipant = async (id) => {};
export const deleteParticipant = async () => {};
