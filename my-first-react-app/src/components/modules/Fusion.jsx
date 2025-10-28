import Button from "./Button";
import { Button2 } from "./Button2";
import { CardButton } from "./CardButton";
import FirstComponent from "./FirstComponent";
import { Text1 } from "./text1";
import { Text2 } from "./Text2";
import { WhatIsJSX, WhatIsReact } from "./WhatIs";

export const Fusion = () => {
  return (
    <>
      <WhatIsReact />
      <WhatIsJSX />
      <FirstComponent />
      <Button />
      <Text1 />
      <Text2 />
      <Button2 />
      <CardButton />
    </>
  );
};
