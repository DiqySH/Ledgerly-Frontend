import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { type LoginData } from "@/types/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "@/schemas/login";
import { ErrorText } from "@/components/ui/error-text";
import { useAuth } from "@/context/auth";
import { useNavigate } from "react-router";
import { FaGoogle } from "react-icons/fa";
import { useState } from "react";
import { Eye, EyeClosed } from "lucide-react";

const LoginPage = () => {
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
  });
  const [isPasswordShown, setIsPasswordShown] = useState<boolean>(false);

  const onLogin = async (data: LoginData) => {
    try {
      const { email, password } = data;
      const { data: user, error } = await login(email, password);
      if (error) {
        throw error;
      }
      console.log("Login success:", user);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      switch (err.message) {
        case "Invalid login credentials":
          setError("email", { message: "Email or password is wrong" });
          setError("password", { message: "Email or password is wrong" });
          break;

        default:
          setError("email", { message: "Something error" });
          setError("password", { message: "Something error" });
          break;
      }
    }
  };

  const onGoogleLogin = async () => {
    try {
      const { data, error } = await loginWithGoogle();
      if (error) {
        throw error;
      }
      console.log("Login success:", data);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      console.log(err);
    }
  };

  return (
    <div className="w-full min-h-screen flex">
      <div className="flex-1/2 bg-white flex flex-col items-center justify-center gap-4">
        <form
          onSubmit={handleSubmit(onLogin)}
          className="max-w-[300px] w-full flex flex-col gap-2"
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm">
              Email
            </label>
            <Input
              id="email"
              type="text"
              {...register("email", { required: true })}
              placeholder="Enter your email"
            />
            {errors.email && <ErrorText>{errors.email.message}</ErrorText>}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="text-sm">
              Password
            </label>
            <div className="w-full relative">
              <div
                className="absolute right-2.5 bottom-2.5 cursor-pointer"
                onClick={() => setIsPasswordShown((prev) => !prev)}
              >
                {(isPasswordShown && <EyeClosed size={16} />) || (
                  <Eye size={16} />
                )}
              </div>
              <Input
                id="password"
                type={isPasswordShown ? "text" : "password"}
                {...register("password", { required: true })}
                placeholder="Enter your password"
                className="w-full"
              />
            </div>
            {errors.password && (
              <ErrorText>{errors.password.message}</ErrorText>
            )}
          </div>
          <span
            className="text-sm ml-auto hover:underline cursor-pointer"
            onClick={() => navigate("#")}
          >
            Forgot password?
          </span>
          <Button className="mt-2">Login</Button>
        </form>
        <div className="w-full grid place-items-center">
          <span className="text-sm">Or continue with</span>
        </div>
        <Button
          variant="secondary"
          className="w-full max-w-[300px] mx-auto flex items-center justify-center gap-2"
          onClick={onGoogleLogin}
        >
          <span>Login with Google</span>
          <FaGoogle />
        </Button>
        <div className="w-full flex items-center justify-center gap-2">
          <span className="text-sm">New here?</span>
          <span
            className="text-sm cursor-pointer text-[#85BB65] hover:text-black hover:underline"
            onClick={() => navigate("/signup")}
          >
            Create an account
          </span>
        </div>
      </div>
      <div className="flex-1/2 lg:block hidden"></div>
    </div>
  );
};

export default LoginPage;
