import { container } from "tsyringe";
import { Rabbitmq } from "utils/rabbitmq/rabbitmq";
import { RabbitmqConnectionOptions } from "utils/rabbitmq/rabbitmq-connection-options-builder";
import { IPublisher, Publisher } from "utils/rabbitmq/rabbitmq-publisher";

export const initialRabbitmq = async (
  options?: RabbitmqConnectionOptions
): Promise<void> => {
  const rabbitmq = container.resolve(Rabbitmq);

  await rabbitmq
    .createConnection((builder) => {
      builder
        .host(options?.host)
        .port(options?.port)
        .username(options?.username)
        .password(options?.password);
    })
    .then(() => {
      container.register<IPublisher>("IPublisher", Publisher);
    });
};
