import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";

import {
  Container,
  Row,
  Col,
  Form,
  FormGroup,
  Label,
  Input,
  Button,
} from "reactstrap";

import logo from "../Images/image.png";

import { memberSchemaValidation } from "../Validation/MemberValidation";
import { registerMember } from "../Features/MemberSlice";

const MemberRegistration = () => {
  const isLoading = useSelector((state) => state.members.isLoading);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(memberSchemaValidation),
    mode: "onChange",
    reValidateMode: "onChange",
  });

  // Connect React Hook Form fields with Reactstrap
  const { ref: nameRef, ...nameField } = register("name");

  const { ref: emailRef, ...emailField } = register("email");

  const { ref: passwordRef, ...passwordField } = register("password");

  const { ref: confirmPasswordRef, ...confirmPasswordField } =
    register("confirmPassword");

  // Register Member
  const onSubmit = async (data) => {
    try {
      const memberData = {
        name: data.name.trim(),
        email: data.email.trim(),
        password: data.password,
      };

      await dispatch(registerMember(memberData)).unwrap();

      alert("GymBuddy member added successfully!");

      reset();

      navigate("/signin");
    } catch (error) {
      console.log("Registration Error:", error);

      alert(
        error?.message ||
          error?.error ||
          "Registration failed. Please try again.",
      );
    }
  };

  return (
    <Container className="member-registration">
      {/* GymBuddy Logo */}
      <Row>
        <Col md={6} className="center">
          <img src={logo} className="center" alt="GymBuddy Logo" />
        </Col>
      </Row>

      {/* Page Title */}
      <Row>
        <Col md={12}>
          <h1>Create Your GymBuddy Account</h1>
          <p>Join GymBuddy and start your fitness journey!</p>
        </Col>
      </Row>

      {/* Registration Form */}
      <Form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Row>
          <Col md={6} className="center">
            {/* Full Name */}
            <FormGroup>
              <Label for="name">Full Name</Label>

              <Input
                id="name"
                type="text"
                placeholder="Enter your full name"
                className="form-control"
                {...nameField}
                innerRef={nameRef}
              />

              <p className="error">{errors.name?.message}</p>
            </FormGroup>

            {/* Email */}
            <FormGroup>
              <Label for="email">Email Address</Label>

              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                className="form-control"
                {...emailField}
                innerRef={emailRef}
              />

              <p className="error">{errors.email?.message}</p>
            </FormGroup>

            {/* Password */}
            <FormGroup>
              <Label for="password">Password</Label>

              <Input
                id="password"
                type="password"
                placeholder="Create a password"
                className="form-control"
                {...passwordField}
                innerRef={passwordRef}
              />

              <p className="error">{errors.password?.message}</p>
            </FormGroup>

            {/* Confirm Password */}
            <FormGroup>
              <Label for="confirmPassword">Confirm Password</Label>

              <Input
                id="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                className="form-control"
                {...confirmPasswordField}
                innerRef={confirmPasswordRef}
              />

              <p className="error">{errors.confirmPassword?.message}</p>
            </FormGroup>

            {/* Submit Button */}
            <Button type="submit" className="button" disabled={isLoading}>
              {isLoading ? "Creating Account..." : "Create Account"}
            </Button>
          </Col>
        </Row>
      </Form>

      {/* Sign In Link */}
      <Row>
        <Col md={12}>
          <p>
            Already have an account? <Link to="/signin">Sign In</Link>
          </p>
        </Col>
      </Row>
    </Container>
  );
};

export default MemberRegistration;
