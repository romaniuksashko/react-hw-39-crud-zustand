import usePhonebookStore from "../../store/phonebookStore";
import style from "./Filter.module.css";

function Filter() {
  const filter = usePhonebookStore((state) => state.filter);
  const setFilter = usePhonebookStore((state) => state.setFilter);

  return (
    <input
      type="text"
      placeholder="Find contact by name"
      value={filter}
      onChange={(event) => {
        setFilter(event.target.value);
      }}
      className={style.filter}
    />
  );
}

export default Filter;
