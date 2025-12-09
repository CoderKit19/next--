"use client";

import { useEffect, useState } from "react";
import {
  Button,
  Col,
  Container,
  Modal,
  ModalBody,
  ModalTitle,
  Row,
} from "react-bootstrap";
import { useRouter } from "next/navigation";
import {
  isLength,
  isNumberString,
  isValidEmail,
  isValidPassword,
} from "@/lib/validation";

export default function ResetPassword() {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [passwordTwo, setPasswordTwo] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setShow(true);
  }, []);

  const inProgress = () => {
    let err = "";
    if (progress == 1) {
      if (!isValidEmail(email)) err = "Почта не найдена";
      if (err) {
        setError(err);
        return;
      }
    } else if (progress == 2) {
      if (!(isLength(code, 6) && isNumberString(code))) err = "Код не верный";
      if (err) {
        setError(err);
        return;
      }
    } else if (progress == 3) {
      if (!isValidPassword(password)) err = "Неверный пароль";
      else if (password != passwordTwo) err = "Пароли не совпадают";
      if (err) {
        setError(err);
        return;
      }
    }
    setError("");
    setProgress((p) => p + 1);
  };

  return (
    <Modal show={show} centered>
      <ModalBody className="modals">
        <Container>
          <ModalTitle className="text-center mb-5">Сброс пароля</ModalTitle>
          <Row className="mb-3">
            <Col xs={5}>
              <label>Электронная почта</label>
            </Col>
            <Col xs={7}>
              <input
                className="input"
                readOnly={progress != 1}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Col>
          </Row>
          {progress >= 2 && (
            <Row className="mb-3">
              <Col xs={5}>
                <label>Код</label>
              </Col>
              <Col xs={7}>
                <input
                  className="input"
                  readOnly={progress != 2}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                />
              </Col>
            </Row>
          )}
          {progress >= 3 && (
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
          )}
          {progress >= 3 && (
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
          )}
          {error && (
            <Row className="mb-1 mt-4">
              <Col className="text-center">
                <label className="error">{error}</label>
              </Col>
            </Row>
          )}
          <Row className="mt-4 mb-3 justify-content-around">
            <Col xs={4}>
              <button className="button" onClick={() => router.push("/auth")}>
                Отмена
              </button>
            </Col>
            <Col xs={4}>
              <button className="button" onClick={inProgress}>
                Отправить
              </button>
            </Col>
          </Row>
        </Container>
      </ModalBody>
    </Modal>
  );
}
