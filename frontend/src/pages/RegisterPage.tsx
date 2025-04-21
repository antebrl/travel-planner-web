import { BaseLayout } from '../layout/BaseLayout.tsx';
import { AuthCard } from '../components/AuthCard.tsx';
import { Box, Button, Heading, Link, VStack } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { Form, Formik } from 'formik';
import { object, string } from 'yup';
import { InputControl } from 'formik-chakra-ui';
import { RegisterData } from '../providers/AuthProvider.tsx';

export const RegisterUserSchema = object({
  email: string().required(),
  password: string().required(),
  vorname: string().required().min(2, 'Mindestens 2 Zeichen'),
  nachname: string().required(),
});

export const RegisterPage = () => {
  return (
    <BaseLayout>
      <Formik<RegisterData>
        initialValues={{
          vorname: '',
          nachname: '',
          email: '',
          password: '',
        }}
        validationSchema={RegisterUserSchema}
        onSubmit={(values, formikHelpers) => {}}
      >
        <Form>
          <AuthCard>
            <Heading my={4}>Register Page</Heading>
            <VStack alignItems="flex-start" gap={4}>
              <InputControl label={'Vorname'} name="vorname" />
              <InputControl label={'Nachname'} name="nachname" />
              <InputControl label={'E-Mail'} name="email" />
              <InputControl
                label={'Password'}
                inputProps={{ type: 'password' }}
                name="password"
              />
              <Button type={'submit'}>Registrieren</Button>
              <Box>
                Bereits ein Konto?{' '}
                <Link as={RouterLink} to={'/auth/login'}>
                  Anmelden
                </Link>
              </Box>
            </VStack>
          </AuthCard>
        </Form>
      </Formik>
    </BaseLayout>
  );
};
