import * as Yup from 'yup';
import React, { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';
import { useFormik, Form, FormikProvider } from 'formik';
import eyeFill from '@iconify/icons-eva/eye-fill';
import eyeOffFill from '@iconify/icons-eva/eye-off-fill';
import { useNavigate } from 'react-router-dom';
import { Stack, TextField, IconButton, InputAdornment } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import useCheckEmail from '../../hooks/useCheckEmail';
import { useDebounce } from '@/features/_global/hooks/useDebounce';
import { emailRegex } from '@/core/libs/helpers/regex';
import useRegister from '../../hooks/useRegister';

const RegisterForm = (): JSX.Element => {
    const [showPassword, setShowPassword] = useState(false);

    const RegisterSchema = Yup.object().shape({
        nama: Yup.string()
            .min(2, 'Too Short!')
            .max(50, 'Too Long!')
            .required('Name is required'),
        email: Yup.string()
            .email('Email must be a valid email address')
            .required('Email is required'),
        password: Yup.string()
            .required('Password is required')
            .min(8, 'Password must be at least 8 characters')
            .max(12, 'Password must not exceed 12 characters')
    });

    const { mutateAsync } = useRegister();

    const formik = useFormik({
        initialValues: {
            nama: '',
            email: '',
            password: ''
        },
        validationSchema: RegisterSchema,
        onSubmit: async (body) => {
            await mutateAsync({
                body
            })
        }
    });


    const { data: isCheckEmail, isFetched } = useCheckEmail({
        email: formik.values.email,
        enabled: emailRegex.test(formik.values.email)
    })

    useEffect(() => {
        if (!isFetched) return
        if (Boolean(isCheckEmail.data)) {
            formik.setFieldError('email', 'Email already exists')
        }
    }, [isCheckEmail])

    const { errors, touched, handleSubmit, isSubmitting, getFieldProps } = formik;

    return (
        <FormikProvider value={formik}>
            <Form autoComplete="off" noValidate onSubmit={handleSubmit}>
                <Stack spacing={3}>

                    <TextField
                        fullWidth
                        autoComplete="username"
                        type="text"
                        label="Fullname"
                        {...getFieldProps('nama')}
                        error={Boolean(touched.nama && errors.nama)}
                        helperText={touched.nama && errors.nama}
                    />
                    <TextField
                        fullWidth
                        autoComplete="email"
                        type="email"
                        label="Email address"
                        // {...getFieldProps('email')}
                        value={formik.values.email}
                        onChange={(e) => {
                            // setEmail(e.target.value)
                            formik.setTouched({ email: true })
                            formik.setFieldValue('email', e.target.value)
                        }}
                        error={Boolean(errors.email)}
                        helperText={errors.email}
                    />

                    <TextField
                        fullWidth
                        autoComplete="current-password"
                        type={showPassword ? 'text' : 'password'}
                        label="Password"
                        {...getFieldProps('password')}
                        InputProps={{
                            endAdornment: (
                                <InputAdornment position="end">
                                    <IconButton
                                        edge="end"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                    >
                                        <Icon icon={showPassword ? eyeFill : eyeOffFill} />
                                    </IconButton>
                                </InputAdornment>
                            )
                        }}
                        error={Boolean(touched.password && errors.password)}
                        helperText={touched.password && errors.password}
                    />

                    <LoadingButton
                        fullWidth
                        size="large"
                        type="submit"
                        variant="contained"
                        disabled={isSubmitting || !formik.isValid || !formik.dirty}
                        loading={isSubmitting}
                    >
                        Register
                    </LoadingButton>
                </Stack>
            </Form>
        </FormikProvider>
    );
};

export default RegisterForm;
