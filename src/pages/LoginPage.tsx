import { useForm } from "react-hook-form";

type LoginValues = {
  email: string;
  password: string;
};

const LoginPage = () => {
  const { register, handleSubmit } = useForm<LoginValues>();

  const onLogin = (data: LoginValues) => {
    const { email, password } = data;
    console.log(email, password);
  };

  return (
    <div className="w-full min-h-screen flex">
      <div className="flex-1/2 bg-white grid place-items-center">
        <form
          onSubmit={handleSubmit(onLogin)}
          className="max-w-[300px] w-full flex flex-col"
        >
          <input type="text" {...register("email", { required: true })} />
        </form>
      </div>
      <div className="flex-1/2 lg:block hidden"></div>
    </div>
  );
};

export default LoginPage;
