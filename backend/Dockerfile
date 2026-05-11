FROM maven:3.9.9-eclipse-temurin-21-alpine AS builder

WORKDIR /build

COPY pom.xml .
RUN mvn dependency:go-offline -B --no-transfer-progress

COPY src ./src
RUN mvn clean package -DskipTests -B --no-transfer-progress


FROM eclipse-temurin:21-jre-alpine

RUN addgroup -g 1000 -S appgroup && \
    adduser -S -u 1000 -G appgroup appuser

WORKDIR /app

COPY --from=builder /build/target/*.jar app.jar

RUN mkdir -p /app/documents /app/profile-pictures && \
    chown -R appuser:appgroup /app

USER appuser

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "/app/app.jar"]
