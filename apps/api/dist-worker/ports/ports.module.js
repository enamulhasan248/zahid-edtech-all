"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PortsModule = void 0;
const common_1 = require("@nestjs/common");
const env_1 = require("../config/env");
const message_channel_1 = require("./message-channel");
const object_storage_1 = require("./object-storage");
const payment_gateway_1 = require("./payment-gateway");
const video_provider_1 = require("./video-provider");
/** Adapters chosen by env (backend-spec.md Ports). */
let PortsModule = class PortsModule {
};
exports.PortsModule = PortsModule;
exports.PortsModule = PortsModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        providers: [
            { provide: object_storage_1.OBJECT_STORAGE, inject: [env_1.ENV], useFactory: (env) => new object_storage_1.S3ObjectStorage(env) },
            { provide: video_provider_1.VIDEO_PROVIDER, inject: [object_storage_1.OBJECT_STORAGE, env_1.ENV], useFactory: (s, env) => new video_provider_1.StubVideoProvider(s, env) },
            { provide: message_channel_1.MESSAGE_CHANNELS, inject: [env_1.ENV], useFactory: (env) => new message_channel_1.MessageChannels([new message_channel_1.SmtpEmailChannel(env)]) },
            { provide: payment_gateway_1.PAYMENT_GATEWAY, inject: [env_1.ENV], useFactory: (env) => new payment_gateway_1.StubPaymentGateway(env) },
        ],
        exports: [object_storage_1.OBJECT_STORAGE, video_provider_1.VIDEO_PROVIDER, message_channel_1.MESSAGE_CHANNELS, payment_gateway_1.PAYMENT_GATEWAY],
    })
], PortsModule);
//# sourceMappingURL=ports.module.js.map