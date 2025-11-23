import { PropsWithChildren } from 'react';

export const ContainerWrapper = ({ children }: PropsWithChildren) => {
	return <div className="container mx-auto px-10 py-5">{children}</div>;
};
