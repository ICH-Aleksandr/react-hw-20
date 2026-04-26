import { useSelector } from "react-redux";
import styles from "./styles.module.css";

export default function UserList() {
  const users = useSelector((state) => state.users.list);

  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>User List</h1>
      <ul className={styles.list}>
        {users.map((user) => (
          <li key={user.id} className={styles.item}>
            {user.name} ({user.email})
          </li>
        ))}
      </ul>
    </div>
  );
}
