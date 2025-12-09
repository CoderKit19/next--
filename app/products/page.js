"use client";
import { Table, Row, Col } from "react-bootstrap";
import { CiUser } from "react-icons/ci";

export default function Products() {
  return (
    <div className="mx-4">
      <Row className="my-4">
        <Col xs={8} lg={7} className="text-end">
          <h2>Продукции</h2>
        </Col>
        <Col xs className="text-end">
          <Row>
            <Col xs>
              <label>User</label>
            </Col>
            <Col xs="auto">
              <button className="button">
                <CiUser size="1.8em" />
              </button>
            </Col>
          </Row>
        </Col>
      </Row>

      <Row>
        <Col md className="mb-3">
          <button className="button">Продукции</button>
        </Col>
        <Col md className="mb-3">
          <button className="button">Производители</button>
        </Col>
        <Col md className="mb-3">
          <button className="button">Пользователи</button>
        </Col>
      </Row>

      <Table bordered responsive className="customTable text-center">
        <thead>
          <tr>
            <th>Название</th>
            <th>Описание</th>
            <th>Производитель</th>
            <th>Тип</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>Смартфон X</td>
            <td>25 000 ₽</td>
            <td>Электроника</td>
            <td>Электроника</td>
          </tr>
          <tr>
            <td>2</td>
            <td>Наушники Y</td>
            <td>3 500 ₽</td>
            <td>Аксессуары</td>
            <td>Аксессуары</td>
          </tr>
        </tbody>
      </Table>
    </div>
  );
}
