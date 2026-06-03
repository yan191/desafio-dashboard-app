"use client";

import { useCallback } from "react";
import { Alert, Button, Card, Form, Input, Label, TextField } from "@heroui/react";

import type { LoginCredentials } from "@/features/auth/types";

export type LoginFormViewProps = {
  onSubmit: (credentials: LoginCredentials) => void | Promise<void>;
  isSubmitting: boolean;
  formError: string | null;
};

/**
 * Apresentação pura do formulário de login (SRP / OCP via props).
 */
export function LoginFormView({ onSubmit, isSubmitting, formError }: LoginFormViewProps) {
  const handleSubmit = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    await onSubmit({ email, password });
  }, [onSubmit]);
  
  return (
    <Card className="w-full max-w-md shadow-sm max-sm:rounded-b-none">
      <Card.Header className="flex flex-col gap-1 px-4 pt-6 sm:px-6">
        <Card.Title className="text-xl sm:text-2xl text-default-foreground font-bold">Dados de acesso</Card.Title>
        <Card.Description className="text-sm">
          Caso não tenha uma conta, entre em contato com o administrador.
        </Card.Description>
      </Card.Header>
      <Form
        className="contents"
        validationBehavior="native"
        onSubmit={handleSubmit}
      >
        <Card.Content className="flex flex-col gap-4 px-4 sm:px-6 pt-4">
          {formError ? (
            <Alert status="danger">
              <Alert.Indicator />
              <Alert.Content>
                <Alert.Title>Não foi possível entrar</Alert.Title>
                <Alert.Description>{formError}</Alert.Description>
              </Alert.Content>
            </Alert>
          ) : null}
          <TextField isRequired name="email" type="email" autoComplete="email">
            <Label className="text-default-foreground">E-mail</Label>
            <Input placeholder="nome@empresa.com" variant="secondary" disabled={isSubmitting} />
          </TextField>
          <TextField isRequired name="password" type="password" autoComplete="current-password">
            <Label className="text-default-foreground">Senha</Label>
            <Input placeholder="••••••••" variant="secondary" disabled={isSubmitting} />
          </TextField>
        </Card.Content>
        <Card.Footer className="flex flex-col gap-3 px-4 pt-4 pb-6 sm:px-6">
          <Button className="w-full" type="submit" isPending={isSubmitting}>
            Entrar
          </Button>
        </Card.Footer>
      </Form>
    </Card>
  );
}
