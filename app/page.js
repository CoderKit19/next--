import styles from "./page.module.css";
import { Container, Row, Col } from "react-bootstrap";

export default function Home() {
  return (
    <div>
 <Table
      striped        // Чередование фона строк
      bordered       // Границы вокруг ячеек
      hover          // Подсветка при наведении
      responsive     // Адаптивность на мобильных
      size="sm"      // Компактный размер
    >
      <thead className="table-primary"> {/* Синий заголовок */}
        <tr>
          <th>ID</th>
          <th>Название</th>
          <th>Цена (₽)</th>
          <th>В наличии</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td>
          <td>Смартфон XYZ</td>
          <td>24 990</td>
          <td>Да</td>
        </tr>
        <tr>
          <td>2</td>
          <td>Чехол универсальный</td>
          <td>490</td>
          <td>Нет</td>
        </tr>
      </tbody>
    </Table>
    </div>
  );
}
