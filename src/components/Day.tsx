import { format } from "date-fns";
import { ja } from "date-fns/locale";

type Props = {
  date: Date;
};

export default function Day({ date }: Props) {
  return <span>{format(date, "M/d(E)", { locale: ja })}</span>;
}
