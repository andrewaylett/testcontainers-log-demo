import { GenericContainerBuilder } from 'testcontainers'

await new GenericContainerBuilder('.', 'Dockerfile').withBuildkit().build();
