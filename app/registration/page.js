"use client";

import {
  isNotNullOrEmpty,
  isValidEmail,
  isValidPassword,
} from "@/lib/validation";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Modal, Container, Row, Col } from "react-bootstrap";

export default function Registration() {
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordTwo, setPasswordTwo] = useState("");

  useEffect(() => {
    setShow(true);
  }, []);

  const register = () => {
    let err = "";
    if (!isNotNullOrEmpty(name)) err += "Пустое имя. ";
    if (!isValidEmail(email)) err += "Неверная почта. ";
    if (!isValidPassword(password)) err += "Неверный пароль. ";
    else if (password != passwordTwo) err += "Пароли не совпадают";
    setError(err);
  };

  return (
    <Modal show={show} centered>
      <Modal.Body className="modals">
        <Container>
          <Modal.Title className="text-center mb-5">Регистрация</Modal.Title>
          <Row className="mb-3">
            <Col xs={5}>
              <label>Имя</label>
            </Col>
            <Col xs={7}>
              <input
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </Col>
          </Row>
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
            <Col xs={5}>
              <label>Повторите пароль</label>
            </Col>
            <Col xs={7}>
              <input
                className="input"
                value={passwordTwo}
                onChange={(e) => setPasswordTwo(e.target.value)}
              />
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
            <button className="button" onClick={register}>
              Зарегистрироваться
            </button>
          </Row>
          <Row className="my-3">
            <Col xs={6}>
              <label>Если есть аккаунта </label>
            </Col>
            <Col xs={6} className="text-end">
              <Link href="/auth">Войдите в систему</Link>
            </Col>
          </Row>
        </Container>
      </Modal.Body>
    </Modal>
  );
}
