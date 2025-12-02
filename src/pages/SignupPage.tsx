import { Button } from "@/components/ui/button";
import { ErrorText } from "@/components/ui/error-text";
import { Input } from "@/components/ui/input";
import { signupSchema } from "@/schemas/signup";
import type { SignupData } from "@/types/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeClosed } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

const SignupPage = () => {
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<SignupData>({
    resolver: zodResolver(signupSchema),
  });
  const [isPasswordShown, setIsPasswordShown] = useState<boolean>(false);
  const [isConfirmPasswordShown, setIsConfirmPasswordShown] =
    useState<boolean>(false);

  const onSignup = async (data: SignupData) => {
    console.log(data);
  };
  return (
    <div className="w-full min-h-screen flex">
      <div className="flex-1/2 bg-white flex flex-col items-center justify-center gap-4">
        <form
          className="max-w-[300px] w-full flex flex-col gap-2"
          onSubmit={handleSubmit(onSignup)}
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
          <div className="flex flex-col gap-2">
            <label htmlFor="confirmPassword" className="text-sm">
              Confirm password
            </label>
            <div className="w-full relative">
              <div
                className="absolute right-2.5 bottom-2.5 cursor-pointer"
                onClick={() => setIsConfirmPasswordShown((prev) => !prev)}
              >
                {(isConfirmPasswordShown && <EyeClosed size={16} />) || (
                  <Eye size={16} />
                )}
              </div>
              <Input
                id="confirmPassword"
                type={isConfirmPasswordShown ? "text" : "password"}
                {...register("confirmPassword", { required: true })}
                placeholder="Confirm your password"
                className="w-full"
              />
            </div>
            {errors.confirmPassword && (
              <ErrorText>{errors.confirmPassword.message}</ErrorText>
            )}
          </div>
          <Button className="mt-2">Create</Button>
        </form>
      </div>
      <div className="flex-1/2 lg:block hidden"></div>
    </div>
  );
};

export default SignupPage;
