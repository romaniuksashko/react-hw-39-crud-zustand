import style from "./Sort.module.css"

import usePhonebookStore from "../../store/phonebookStore"

function Sort() {
  const setCategory = usePhonebookStore((state) => state.setCategory)

  return (
    <select onChange={(event) => setCategory(event.target.value)} className={style.select}>
      <option value="all">All contacts</option>
      <option value="favourite">Favourite</option>
      <option value="unfavourite">Not favourite</option>
    </select>
  )
}

export default Sort