"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Partida = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const typeorm_1 = require("typeorm");
let Partida = class Partida {
    id;
    esporte;
    local;
    data;
    horario;
    quantidadeJogadores;
    organizador;
};
exports.Partida = Partida;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Partida.prototype, "id", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    (0, class_validator_1.IsNotEmpty)(),
    (0, typeorm_1.Column)({ length: 100, nullable: false }),
    __metadata("design:type", String)
], Partida.prototype, "esporte", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => value?.trim()),
    (0, class_validator_1.IsNotEmpty)({ message: "O Texto é Obrigatório" }),
    (0, class_validator_1.Length)(10, 1000, { message: "O Texto deve ter entre 10 e 1000 caracteres" }),
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Partida.prototype, "local", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: "A Data é Obrigatório" }),
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", Date)
], Partida.prototype, "data", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: "O Horario é Obrigatório" }),
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Partida.prototype, "horario", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: "A Quantidade é Obrigatório" }),
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Partida.prototype, "quantidadeJogadores", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: "O Texto é Obrigatório" }),
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Partida.prototype, "organizador", void 0);
exports.Partida = Partida = __decorate([
    (0, typeorm_1.Entity)({ name: "tb_partidas" })
], Partida);
//# sourceMappingURL=atividade.entity.js.map