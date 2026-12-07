import { Status } from "./components/StatusBadge";

export type Item = {
  id: string;
  status: Status;
  category: string;
  title: string;
  date: string;
  location: string;
};
