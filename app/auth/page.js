"use client";

import { isValidEmail, isValidPassword } from "@/lib/validation";
import Link from "next/link";

import { useState, useEffect } from "react";
import { Modal, Button, Container, Row, Col } from "react-bootstrap";

export default function Auth() {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const logIn = () => {
    let err = "";
    if (!isValidEmail(email)) err += "Неверная почта. ";
    if (!isValidPassword(password)) err += "Неверный пароль.";
    setError(err);
  };

  useEffect(() => {
    setShow(true);
  }, []);

  return (
    <Modal show={show} centered>
      <Modal.Body className="modals">
        <Container>
          <Modal.Title className="text-center mb-5">Вход в систему</Modal.Title>
          <Row className="mb-3">
            <Col xs={5}>
              <label>Электронная почта</label>
            </Col>
            <Col xs={7}>
              <input
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Col>
          </Row>
          <Row className="mb-3">
            <Col xs={5}>
              <label>Пароль</label>
            </Col>
            <Col xs={7}>
              <input
                className="input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Col>
          </Row>
          <Row className="mb-3">
            <Col xs={12} className="text-end">
              <label>Забыли пароль? </label>
              <Link href="/resetPassword"> Сбросить</Link>
            </Col>
          </Row>
          {error && (
            <Row className="mb-3 mt-4">
              <Col className="text-center">
                <label className="error">{error}</label>
              </Col>
            </Row>
          )}
          <Row className="text-center">
            <button className="button" onClick={logIn}>
              Вход
            </button>
          </Row>
          <Row className="my-3">
            <Col xs={6}>
              <label>Если нет аккаунта </label>
            </Col>
            <Col xs={6} className="text-end">
              <Link href="./registration">Зарегистрируйтесь</Link>
            </Col>
          </Row>
        </Container>
      </Modal.Body>
    </Modal>
  );
}
