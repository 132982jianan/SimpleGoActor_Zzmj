import * as $protobuf from "protobufjs";
import Long = require("long");
/** Namespace simplegoactor. */
export namespace simplegoactor {

    /** Namespace client. */
    namespace client {

        /** MsgId enum. */
        enum MsgId {
            MSG_ID_NONE = 0,
            HEART_REQ = 101,
            HEART_RESP = 102,
            PLAYER_LOGIN_REQ = 103,
            PLAYER_LOGIN_RESP = 104,
            CREATE_ROLE_REQ = 105,
            CREATE_ROLE_RESP = 106,
            PLAYER_INFO_PUSH = 130,
            ACCOUNT_KICKED_PUSH = 132,
            CLOCK_SYNC_PUSH = 134,
            GET_PLAYER_STATUS_REQ = 201,
            GET_PLAYER_STATUS_RESP = 202,
            CREATE_CUSTOM_ROOM_REQ = 203,
            CREATE_CUSTOM_ROOM_RESP = 204,
            ENTER_CUSTOM_ROOM_REQ = 205,
            ENTER_CUSTOM_ROOM_RESP = 206,
            RECONNECT_ROOM_REQ = 207,
            RECONNECT_ROOM_RESP = 208,
            GET_HISTORY_LIST_REQ = 209,
            GET_HISTORY_LIST_RESP = 210,
            GET_ROOM_GAMES_REQ = 211,
            GET_ROOM_GAMES_RESP = 212,
            GET_GAME_REPLAY_REQ = 213,
            GET_GAME_REPLAY_RESP = 214,
            GET_AREA_HALL_LIST_REQ = 215,
            GET_AREA_HALL_LIST_RESP = 216,
            ENTER_AREA_HALL_REQ = 217,
            ENTER_AREA_HALL_RESP = 218,
            LEAVE_AREA_HALL_REQ = 219,
            LEAVE_AREA_HALL_RESP = 220,
            LIST_CUSTOM_ROOMS_REQ = 221,
            LIST_CUSTOM_ROOMS_RESP = 222,
            GET_MALL_INFO_REQ = 223,
            GET_MALL_INFO_RESP = 224,
            BUY_MALL_GOOD_REQ = 225,
            BUY_MALL_GOOD_RESP = 226,
            PLAYER_CURRENCY_PUSH = 280,
            DAILY_RELIEF_PUSH = 282,
            AREA_HALL_LIST_PUSH = 284,
            CUSTOM_ROOM_LIST_PUSH = 286,
            MATCH_ROOM_ASSIGNED_PUSH = 288,
            ROOM_READY_REQ = 301,
            ROOM_READY_RESP = 302,
            ROOM_ROLL_DICE_1_REQ = 303,
            ROOM_ROLL_DICE_1_RESP = 304,
            ROOM_ROLL_DICE_2_REQ = 305,
            ROOM_ROLL_DICE_2_RESP = 306,
            ROOM_CHU_PAI_REQ = 307,
            ROOM_CHU_PAI_RESP = 308,
            ROOM_PENG_REQ = 309,
            ROOM_PENG_RESP = 310,
            ROOM_GANG_REQ = 311,
            ROOM_GANG_RESP = 312,
            ROOM_HU_REQ = 313,
            ROOM_HU_RESP = 314,
            ROOM_GUO_REQ = 315,
            ROOM_GUO_RESP = 316,
            ROOM_LEAVE_REQ = 317,
            ROOM_LEAVE_RESP = 318,
            ROOM_TRUSTEE_REQ = 319,
            ROOM_TRUSTEE_RESP = 320,
            ROOM_SEAT_JOINED_PUSH = 350,
            ROOM_SEAT_LEFT_PUSH = 352,
            ROOM_SEAT_STATE_PUSH = 354,
            ROOM_SEAT_READY_PUSH = 356,
            ROOM_DISMISSED_PUSH = 358,
            ROOM_GAME_BEGIN_PUSH = 362,
            ROOM_DICE_1_PUSH = 364,
            ROOM_DICE_2_WAIT_PUSH = 366,
            ROOM_DICE_2_PUSH = 368,
            ROOM_DEAL_PUSH = 370,
            ROOM_MJ_COUNT_PUSH = 380,
            ROOM_TURN_PUSH = 382,
            ROOM_MO_PAI_PUSH = 384,
            ROOM_CHU_PAI_NOTIFY_PUSH = 386,
            ROOM_ACTION_PUSH = 388,
            ROOM_PENG_NOTIFY_PUSH = 390,
            ROOM_GANG_NOTIFY_PUSH = 394,
            ROOM_HU_PUSH = 396,
            ROOM_GUO_RESULT_PUSH = 400,
            ROOM_TRUSTEE_PUSH = 402,
            ROOM_ROUND_OVER_PUSH = 404,
            ROOM_GAME_SYNC_PUSH = 406,
            ROOM_CHAT_REQ = 451,
            ROOM_CHAT_RESP = 452,
            ROOM_QUICK_CHAT_REQ = 453,
            ROOM_QUICK_CHAT_RESP = 454,
            ROOM_EMOJI_REQ = 455,
            ROOM_EMOJI_RESP = 456,
            ROOM_VOICE_REQ = 457,
            ROOM_VOICE_RESP = 458,
            SEND_WORLD_SPEAKER_REQ = 459,
            SEND_WORLD_SPEAKER_RESP = 460,
            ROOM_CHAT_PUSH = 480,
            ROOM_QUICK_CHAT_PUSH = 482,
            ROOM_EMOJI_PUSH = 484,
            ROOM_VOICE_PUSH = 486,
            WORLD_SPEAKER_PUSH = 488
        }

        /** ErrorCode enum. */
        enum ErrorCode {
            ERROR_CODE_OK = 0,
            ERROR_CODE_UNKNOWN = 1,
            ERROR_CODE_INVALID_PARAM = 2,
            ERROR_CODE_NOT_LOGGED_IN = 3,
            ERROR_CODE_SERVICE_UNAVAILABLE = 4,
            ERROR_CODE_CONFIG_NOT_FOUND = 5,
            LOGIN_INVALID_ACCOUNT = 101,
            LOGIN_TOKEN_INVALID = 102,
            LOGIN_ACCOUNT_BLOCKED = 103,
            LOGIN_ALREADY_ONLINE = 104,
            LOGIN_NEED_CREATE_ROLE = 105,
            ROLE_ALREADY_EXISTS = 106,
            ROLE_NICKNAME_INVALID = 107,
            LOBBY_COINS_NOT_ENOUGH = 201,
            LOBBY_ALREADY_IN_ROOM = 202,
            LOBBY_NOT_IN_ROOM = 203,
            LOBBY_ROOM_NOT_FOUND = 204,
            LOBBY_ROOM_FULL = 205,
            LOBBY_AREA_NOT_FOUND = 206,
            LOBBY_AREA_FULL = 207,
            LOBBY_NOT_IN_CUSTOM_AREA = 208,
            LOBBY_ROOM_PASSWORD_WRONG = 209,
            LOBBY_BASE_MONEY_INVALID = 210,
            LOBBY_HISTORY_NOT_FOUND = 211,
            MALL_GOOD_NOT_FOUND = 220,
            MALL_BEANS_NOT_ENOUGH = 221,
            MALL_COUNT_INVALID = 222,
            ROOM_GAME_ALREADY_BEGAN = 301,
            ROOM_STATE_INVALID = 305,
            ROOM_NOT_YOUR_TURN = 306,
            ROOM_INVALID_TILE = 307,
            ROOM_ACTION_NOT_AVAILABLE = 311,
            ROOM_DICE_NOT_YOUR_TURN = 312,
            CHAT_CONTENT_INVALID = 401,
            CHAT_QUICK_ID_INVALID = 402,
            CHAT_EMOJI_ID_INVALID = 403,
            CHAT_VOICE_INVALID = 404,
            CHAT_SPEAKER_NOT_ENOUGH = 405
        }

        /** Properties of a ClientMsg. */
        interface IClientMsg {

            /** ClientMsg msgId */
            msgId?: (number|null);

            /** ClientMsg seq */
            seq?: (number|null);

            /** ClientMsg body */
            body?: (Uint8Array|null);
        }

        /** Represents a ClientMsg. */
        class ClientMsg implements IClientMsg {

            /**
             * Constructs a new ClientMsg.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IClientMsg);

            /** ClientMsg msgId. */
            public msgId: number;

            /** ClientMsg seq. */
            public seq: number;

            /** ClientMsg body. */
            public body: Uint8Array;

            /**
             * Creates a new ClientMsg instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ClientMsg instance
             */
            public static create(properties?: simplegoactor.client.IClientMsg): simplegoactor.client.ClientMsg;

            /**
             * Encodes the specified ClientMsg message. Does not implicitly {@link simplegoactor.client.ClientMsg.verify|verify} messages.
             * @param message ClientMsg message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IClientMsg, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ClientMsg message, length delimited. Does not implicitly {@link simplegoactor.client.ClientMsg.verify|verify} messages.
             * @param message ClientMsg message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IClientMsg, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ClientMsg message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ClientMsg
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.ClientMsg;

            /**
             * Decodes a ClientMsg message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ClientMsg
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.ClientMsg;

            /**
             * Verifies a ClientMsg message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ClientMsg message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ClientMsg
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.ClientMsg;

            /**
             * Creates a plain object from a ClientMsg message. Also converts values to other types if specified.
             * @param message ClientMsg
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.ClientMsg, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ClientMsg to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ClientMsg
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** LoginType enum. */
        enum LoginType {
            LOGIN_TYPE_NONE = 0,
            LOGIN_TYPE_DEBUG = 1,
            LOGIN_TYPE_WX = 2
        }

        /** AreaType enum. */
        enum AreaType {
            AREA_TYPE_NONE = 0,
            AREA_TYPE_MATCH = 1,
            AREA_TYPE_CUSTOM = 2
        }

        /** GangType enum. */
        enum GangType {
            GANG_TYPE_NONE = 0,
            GANG_TYPE_AN_GANG = 1,
            GANG_TYPE_DIAN_GANG = 2,
            GANG_TYPE_BU_GANG = 3
        }

        /** RoomPhase enum. */
        enum RoomPhase {
            ROOM_PHASE_IDLE = 0,
            ROOM_PHASE_DICE_1 = 1,
            ROOM_PHASE_DICE_1_SHOW = 2,
            ROOM_PHASE_DICE_2 = 3,
            ROOM_PHASE_DICE_2_SHOW = 4,
            ROOM_PHASE_DEALING = 5,
            ROOM_PHASE_PLAYING = 6,
            ROOM_PHASE_ROUND_END = 7
        }

        /** SeatLeaveReason enum. */
        enum SeatLeaveReason {
            SEAT_LEAVE_NONE = 0,
            SEAT_LEAVE_MANUAL = 1,
            SEAT_LEAVE_LOW_COINS = 2,
            SEAT_LEAVE_OFFLINE = 3,
            SEAT_LEAVE_DISMISSED = 4
        }

        /** ReplayActionType enum. */
        enum ReplayActionType {
            REPLAY_ACTION_NONE = 0,
            REPLAY_ACTION_CHU_PAI = 1,
            REPLAY_ACTION_MO_PAI = 2,
            REPLAY_ACTION_GANG_MO_PAI = 3,
            REPLAY_ACTION_PENG = 4,
            REPLAY_ACTION_AN_GANG = 5,
            REPLAY_ACTION_DIAN_GANG = 6,
            REPLAY_ACTION_BU_GANG = 7,
            REPLAY_ACTION_ZI_MO = 8
        }

        /** Properties of a PlayerBrief. */
        interface IPlayerBrief {

            /** PlayerBrief playerId */
            playerId?: (number|Long|null);

            /** PlayerBrief loginType */
            loginType?: (simplegoactor.client.LoginType|null);

            /** PlayerBrief loginName */
            loginName?: (string|null);

            /** PlayerBrief nickname */
            nickname?: (string|null);

            /** PlayerBrief sex */
            sex?: (number|null);

            /** PlayerBrief headImgUrl */
            headImgUrl?: (string|null);

            /** PlayerBrief coins */
            coins?: (number|Long|null);

            /** PlayerBrief beans */
            beans?: (number|Long|null);

            /** PlayerBrief speakers */
            speakers?: (number|null);

            /** PlayerBrief clientIp */
            clientIp?: (string|null);
        }

        /** Represents a PlayerBrief. */
        class PlayerBrief implements IPlayerBrief {

            /**
             * Constructs a new PlayerBrief.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IPlayerBrief);

            /** PlayerBrief playerId. */
            public playerId: (number|Long);

            /** PlayerBrief loginType. */
            public loginType: simplegoactor.client.LoginType;

            /** PlayerBrief loginName. */
            public loginName: string;

            /** PlayerBrief nickname. */
            public nickname: string;

            /** PlayerBrief sex. */
            public sex: number;

            /** PlayerBrief headImgUrl. */
            public headImgUrl: string;

            /** PlayerBrief coins. */
            public coins: (number|Long);

            /** PlayerBrief beans. */
            public beans: (number|Long);

            /** PlayerBrief speakers. */
            public speakers: number;

            /** PlayerBrief clientIp. */
            public clientIp: string;

            /**
             * Creates a new PlayerBrief instance using the specified properties.
             * @param [properties] Properties to set
             * @returns PlayerBrief instance
             */
            public static create(properties?: simplegoactor.client.IPlayerBrief): simplegoactor.client.PlayerBrief;

            /**
             * Encodes the specified PlayerBrief message. Does not implicitly {@link simplegoactor.client.PlayerBrief.verify|verify} messages.
             * @param message PlayerBrief message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IPlayerBrief, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified PlayerBrief message, length delimited. Does not implicitly {@link simplegoactor.client.PlayerBrief.verify|verify} messages.
             * @param message PlayerBrief message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IPlayerBrief, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a PlayerBrief message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns PlayerBrief
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.PlayerBrief;

            /**
             * Decodes a PlayerBrief message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns PlayerBrief
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.PlayerBrief;

            /**
             * Verifies a PlayerBrief message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a PlayerBrief message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns PlayerBrief
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.PlayerBrief;

            /**
             * Creates a plain object from a PlayerBrief message. Also converts values to other types if specified.
             * @param message PlayerBrief
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.PlayerBrief, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this PlayerBrief to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for PlayerBrief
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of an AreaHallInfo. */
        interface IAreaHallInfo {

            /** AreaHallInfo areaId */
            areaId?: (number|null);

            /** AreaHallInfo areaType */
            areaType?: (simplegoactor.client.AreaType|null);

            /** AreaHallInfo name */
            name?: (string|null);

            /** AreaHallInfo baseMoney */
            baseMoney?: (number|Long|null);

            /** AreaHallInfo minCoins */
            minCoins?: (number|Long|null);

            /** AreaHallInfo capacity */
            capacity?: (number|null);

            /** AreaHallInfo onlineCount */
            onlineCount?: (number|null);
        }

        /** Represents an AreaHallInfo. */
        class AreaHallInfo implements IAreaHallInfo {

            /**
             * Constructs a new AreaHallInfo.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IAreaHallInfo);

            /** AreaHallInfo areaId. */
            public areaId: number;

            /** AreaHallInfo areaType. */
            public areaType: simplegoactor.client.AreaType;

            /** AreaHallInfo name. */
            public name: string;

            /** AreaHallInfo baseMoney. */
            public baseMoney: (number|Long);

            /** AreaHallInfo minCoins. */
            public minCoins: (number|Long);

            /** AreaHallInfo capacity. */
            public capacity: number;

            /** AreaHallInfo onlineCount. */
            public onlineCount: number;

            /**
             * Creates a new AreaHallInfo instance using the specified properties.
             * @param [properties] Properties to set
             * @returns AreaHallInfo instance
             */
            public static create(properties?: simplegoactor.client.IAreaHallInfo): simplegoactor.client.AreaHallInfo;

            /**
             * Encodes the specified AreaHallInfo message. Does not implicitly {@link simplegoactor.client.AreaHallInfo.verify|verify} messages.
             * @param message AreaHallInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IAreaHallInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified AreaHallInfo message, length delimited. Does not implicitly {@link simplegoactor.client.AreaHallInfo.verify|verify} messages.
             * @param message AreaHallInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IAreaHallInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an AreaHallInfo message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns AreaHallInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.AreaHallInfo;

            /**
             * Decodes an AreaHallInfo message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns AreaHallInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.AreaHallInfo;

            /**
             * Verifies an AreaHallInfo message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an AreaHallInfo message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns AreaHallInfo
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.AreaHallInfo;

            /**
             * Creates a plain object from an AreaHallInfo message. Also converts values to other types if specified.
             * @param message AreaHallInfo
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.AreaHallInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this AreaHallInfo to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for AreaHallInfo
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a CustomRoomBrief. */
        interface ICustomRoomBrief {

            /** CustomRoomBrief roomId */
            roomId?: (string|null);

            /** CustomRoomBrief ownerName */
            ownerName?: (string|null);

            /** CustomRoomBrief ownerSex */
            ownerSex?: (number|null);

            /** CustomRoomBrief ownerAvatar */
            ownerAvatar?: (string|null);

            /** CustomRoomBrief baseMoney */
            baseMoney?: (number|Long|null);

            /** CustomRoomBrief playerCount */
            playerCount?: (number|null);

            /** CustomRoomBrief locked */
            locked?: (boolean|null);

            /** CustomRoomBrief playing */
            playing?: (boolean|null);
        }

        /** Represents a CustomRoomBrief. */
        class CustomRoomBrief implements ICustomRoomBrief {

            /**
             * Constructs a new CustomRoomBrief.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.ICustomRoomBrief);

            /** CustomRoomBrief roomId. */
            public roomId: string;

            /** CustomRoomBrief ownerName. */
            public ownerName: string;

            /** CustomRoomBrief ownerSex. */
            public ownerSex: number;

            /** CustomRoomBrief ownerAvatar. */
            public ownerAvatar: string;

            /** CustomRoomBrief baseMoney. */
            public baseMoney: (number|Long);

            /** CustomRoomBrief playerCount. */
            public playerCount: number;

            /** CustomRoomBrief locked. */
            public locked: boolean;

            /** CustomRoomBrief playing. */
            public playing: boolean;

            /**
             * Creates a new CustomRoomBrief instance using the specified properties.
             * @param [properties] Properties to set
             * @returns CustomRoomBrief instance
             */
            public static create(properties?: simplegoactor.client.ICustomRoomBrief): simplegoactor.client.CustomRoomBrief;

            /**
             * Encodes the specified CustomRoomBrief message. Does not implicitly {@link simplegoactor.client.CustomRoomBrief.verify|verify} messages.
             * @param message CustomRoomBrief message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.ICustomRoomBrief, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified CustomRoomBrief message, length delimited. Does not implicitly {@link simplegoactor.client.CustomRoomBrief.verify|verify} messages.
             * @param message CustomRoomBrief message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.ICustomRoomBrief, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a CustomRoomBrief message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns CustomRoomBrief
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.CustomRoomBrief;

            /**
             * Decodes a CustomRoomBrief message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns CustomRoomBrief
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.CustomRoomBrief;

            /**
             * Verifies a CustomRoomBrief message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a CustomRoomBrief message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns CustomRoomBrief
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.CustomRoomBrief;

            /**
             * Creates a plain object from a CustomRoomBrief message. Also converts values to other types if specified.
             * @param message CustomRoomBrief
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.CustomRoomBrief, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this CustomRoomBrief to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for CustomRoomBrief
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomConf. */
        interface IRoomConf {

            /** RoomConf areaId */
            areaId?: (number|null);

            /** RoomConf areaType */
            areaType?: (simplegoactor.client.AreaType|null);

            /** RoomConf baseMoney */
            baseMoney?: (number|Long|null);

            /** RoomConf locked */
            locked?: (boolean|null);

            /** RoomConf ownerId */
            ownerId?: (number|Long|null);
        }

        /** Represents a RoomConf. */
        class RoomConf implements IRoomConf {

            /**
             * Constructs a new RoomConf.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomConf);

            /** RoomConf areaId. */
            public areaId: number;

            /** RoomConf areaType. */
            public areaType: simplegoactor.client.AreaType;

            /** RoomConf baseMoney. */
            public baseMoney: (number|Long);

            /** RoomConf locked. */
            public locked: boolean;

            /** RoomConf ownerId. */
            public ownerId: (number|Long);

            /**
             * Creates a new RoomConf instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomConf instance
             */
            public static create(properties?: simplegoactor.client.IRoomConf): simplegoactor.client.RoomConf;

            /**
             * Encodes the specified RoomConf message. Does not implicitly {@link simplegoactor.client.RoomConf.verify|verify} messages.
             * @param message RoomConf message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomConf, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomConf message, length delimited. Does not implicitly {@link simplegoactor.client.RoomConf.verify|verify} messages.
             * @param message RoomConf message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomConf, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomConf message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomConf
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomConf;

            /**
             * Decodes a RoomConf message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomConf
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomConf;

            /**
             * Verifies a RoomConf message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomConf message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomConf
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomConf;

            /**
             * Creates a plain object from a RoomConf message. Also converts values to other types if specified.
             * @param message RoomConf
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomConf, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomConf to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomConf
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomSeatInfo. */
        interface IRoomSeatInfo {

            /** RoomSeatInfo seatIndex */
            seatIndex?: (number|null);

            /** RoomSeatInfo playerId */
            playerId?: (number|Long|null);

            /** RoomSeatInfo nickname */
            nickname?: (string|null);

            /** RoomSeatInfo sex */
            sex?: (number|null);

            /** RoomSeatInfo headImgUrl */
            headImgUrl?: (string|null);

            /** RoomSeatInfo clientIp */
            clientIp?: (string|null);

            /** RoomSeatInfo coins */
            coins?: (number|Long|null);

            /** RoomSeatInfo online */
            online?: (boolean|null);

            /** RoomSeatInfo ready */
            ready?: (boolean|null);

            /** RoomSeatInfo trustee */
            trustee?: (boolean|null);
        }

        /** Represents a RoomSeatInfo. */
        class RoomSeatInfo implements IRoomSeatInfo {

            /**
             * Constructs a new RoomSeatInfo.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomSeatInfo);

            /** RoomSeatInfo seatIndex. */
            public seatIndex: number;

            /** RoomSeatInfo playerId. */
            public playerId: (number|Long);

            /** RoomSeatInfo nickname. */
            public nickname: string;

            /** RoomSeatInfo sex. */
            public sex: number;

            /** RoomSeatInfo headImgUrl. */
            public headImgUrl: string;

            /** RoomSeatInfo clientIp. */
            public clientIp: string;

            /** RoomSeatInfo coins. */
            public coins: (number|Long);

            /** RoomSeatInfo online. */
            public online: boolean;

            /** RoomSeatInfo ready. */
            public ready: boolean;

            /** RoomSeatInfo trustee. */
            public trustee: boolean;

            /**
             * Creates a new RoomSeatInfo instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomSeatInfo instance
             */
            public static create(properties?: simplegoactor.client.IRoomSeatInfo): simplegoactor.client.RoomSeatInfo;

            /**
             * Encodes the specified RoomSeatInfo message. Does not implicitly {@link simplegoactor.client.RoomSeatInfo.verify|verify} messages.
             * @param message RoomSeatInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomSeatInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomSeatInfo message, length delimited. Does not implicitly {@link simplegoactor.client.RoomSeatInfo.verify|verify} messages.
             * @param message RoomSeatInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomSeatInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomSeatInfo message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomSeatInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomSeatInfo;

            /**
             * Decodes a RoomSeatInfo message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomSeatInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomSeatInfo;

            /**
             * Verifies a RoomSeatInfo message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomSeatInfo message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomSeatInfo
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomSeatInfo;

            /**
             * Creates a plain object from a RoomSeatInfo message. Also converts values to other types if specified.
             * @param message RoomSeatInfo
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomSeatInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomSeatInfo to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomSeatInfo
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomSnapshot. */
        interface IRoomSnapshot {

            /** RoomSnapshot roomId */
            roomId?: (string|null);

            /** RoomSnapshot roomUuid */
            roomUuid?: (string|null);

            /** RoomSnapshot conf */
            conf?: (simplegoactor.client.IRoomConf|null);

            /** RoomSnapshot numOfGames */
            numOfGames?: (number|null);

            /** RoomSnapshot bankerSeat */
            bankerSeat?: (number|null);

            /** RoomSnapshot seats */
            seats?: (simplegoactor.client.IRoomSeatInfo[]|null);
        }

        /** Represents a RoomSnapshot. */
        class RoomSnapshot implements IRoomSnapshot {

            /**
             * Constructs a new RoomSnapshot.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomSnapshot);

            /** RoomSnapshot roomId. */
            public roomId: string;

            /** RoomSnapshot roomUuid. */
            public roomUuid: string;

            /** RoomSnapshot conf. */
            public conf?: (simplegoactor.client.IRoomConf|null);

            /** RoomSnapshot numOfGames. */
            public numOfGames: number;

            /** RoomSnapshot bankerSeat. */
            public bankerSeat: number;

            /** RoomSnapshot seats. */
            public seats: simplegoactor.client.IRoomSeatInfo[];

            /**
             * Creates a new RoomSnapshot instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomSnapshot instance
             */
            public static create(properties?: simplegoactor.client.IRoomSnapshot): simplegoactor.client.RoomSnapshot;

            /**
             * Encodes the specified RoomSnapshot message. Does not implicitly {@link simplegoactor.client.RoomSnapshot.verify|verify} messages.
             * @param message RoomSnapshot message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomSnapshot, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomSnapshot message, length delimited. Does not implicitly {@link simplegoactor.client.RoomSnapshot.verify|verify} messages.
             * @param message RoomSnapshot message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomSnapshot, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomSnapshot message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomSnapshot
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomSnapshot;

            /**
             * Decodes a RoomSnapshot message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomSnapshot
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomSnapshot;

            /**
             * Verifies a RoomSnapshot message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomSnapshot message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomSnapshot
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomSnapshot;

            /**
             * Creates a plain object from a RoomSnapshot message. Also converts values to other types if specified.
             * @param message RoomSnapshot
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomSnapshot, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomSnapshot to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomSnapshot
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a HeartReq. */
        interface IHeartReq {

            /** HeartReq clientTime */
            clientTime?: (number|Long|null);
        }

        /** Represents a HeartReq. */
        class HeartReq implements IHeartReq {

            /**
             * Constructs a new HeartReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IHeartReq);

            /** HeartReq clientTime. */
            public clientTime: (number|Long);

            /**
             * Creates a new HeartReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns HeartReq instance
             */
            public static create(properties?: simplegoactor.client.IHeartReq): simplegoactor.client.HeartReq;

            /**
             * Encodes the specified HeartReq message. Does not implicitly {@link simplegoactor.client.HeartReq.verify|verify} messages.
             * @param message HeartReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IHeartReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified HeartReq message, length delimited. Does not implicitly {@link simplegoactor.client.HeartReq.verify|verify} messages.
             * @param message HeartReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IHeartReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a HeartReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns HeartReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.HeartReq;

            /**
             * Decodes a HeartReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns HeartReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.HeartReq;

            /**
             * Verifies a HeartReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a HeartReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns HeartReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.HeartReq;

            /**
             * Creates a plain object from a HeartReq message. Also converts values to other types if specified.
             * @param message HeartReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.HeartReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this HeartReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for HeartReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a HeartResp. */
        interface IHeartResp {

            /** HeartResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** HeartResp serverTime */
            serverTime?: (number|Long|null);
        }

        /** Represents a HeartResp. */
        class HeartResp implements IHeartResp {

            /**
             * Constructs a new HeartResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IHeartResp);

            /** HeartResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** HeartResp serverTime. */
            public serverTime: (number|Long);

            /**
             * Creates a new HeartResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns HeartResp instance
             */
            public static create(properties?: simplegoactor.client.IHeartResp): simplegoactor.client.HeartResp;

            /**
             * Encodes the specified HeartResp message. Does not implicitly {@link simplegoactor.client.HeartResp.verify|verify} messages.
             * @param message HeartResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IHeartResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified HeartResp message, length delimited. Does not implicitly {@link simplegoactor.client.HeartResp.verify|verify} messages.
             * @param message HeartResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IHeartResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a HeartResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns HeartResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.HeartResp;

            /**
             * Decodes a HeartResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns HeartResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.HeartResp;

            /**
             * Verifies a HeartResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a HeartResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns HeartResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.HeartResp;

            /**
             * Creates a plain object from a HeartResp message. Also converts values to other types if specified.
             * @param message HeartResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.HeartResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this HeartResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for HeartResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a PlayerLoginReq. */
        interface IPlayerLoginReq {

            /** PlayerLoginReq loginType */
            loginType?: (simplegoactor.client.LoginType|null);

            /** PlayerLoginReq loginName */
            loginName?: (string|null);

            /** PlayerLoginReq token */
            token?: (string|null);
        }

        /** Represents a PlayerLoginReq. */
        class PlayerLoginReq implements IPlayerLoginReq {

            /**
             * Constructs a new PlayerLoginReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IPlayerLoginReq);

            /** PlayerLoginReq loginType. */
            public loginType: simplegoactor.client.LoginType;

            /** PlayerLoginReq loginName. */
            public loginName: string;

            /** PlayerLoginReq token. */
            public token: string;

            /**
             * Creates a new PlayerLoginReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns PlayerLoginReq instance
             */
            public static create(properties?: simplegoactor.client.IPlayerLoginReq): simplegoactor.client.PlayerLoginReq;

            /**
             * Encodes the specified PlayerLoginReq message. Does not implicitly {@link simplegoactor.client.PlayerLoginReq.verify|verify} messages.
             * @param message PlayerLoginReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IPlayerLoginReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified PlayerLoginReq message, length delimited. Does not implicitly {@link simplegoactor.client.PlayerLoginReq.verify|verify} messages.
             * @param message PlayerLoginReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IPlayerLoginReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a PlayerLoginReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns PlayerLoginReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.PlayerLoginReq;

            /**
             * Decodes a PlayerLoginReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns PlayerLoginReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.PlayerLoginReq;

            /**
             * Verifies a PlayerLoginReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a PlayerLoginReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns PlayerLoginReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.PlayerLoginReq;

            /**
             * Creates a plain object from a PlayerLoginReq message. Also converts values to other types if specified.
             * @param message PlayerLoginReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.PlayerLoginReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this PlayerLoginReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for PlayerLoginReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a PlayerLoginResp. */
        interface IPlayerLoginResp {

            /** PlayerLoginResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** PlayerLoginResp needCreateRole */
            needCreateRole?: (boolean|null);

            /** PlayerLoginResp brief */
            brief?: (simplegoactor.client.IPlayerBrief|null);

            /** PlayerLoginResp activeRoomId */
            activeRoomId?: (string|null);

            /** PlayerLoginResp serverTimeMs */
            serverTimeMs?: (number|Long|null);
        }

        /** Represents a PlayerLoginResp. */
        class PlayerLoginResp implements IPlayerLoginResp {

            /**
             * Constructs a new PlayerLoginResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IPlayerLoginResp);

            /** PlayerLoginResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** PlayerLoginResp needCreateRole. */
            public needCreateRole: boolean;

            /** PlayerLoginResp brief. */
            public brief?: (simplegoactor.client.IPlayerBrief|null);

            /** PlayerLoginResp activeRoomId. */
            public activeRoomId: string;

            /** PlayerLoginResp serverTimeMs. */
            public serverTimeMs: (number|Long);

            /**
             * Creates a new PlayerLoginResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns PlayerLoginResp instance
             */
            public static create(properties?: simplegoactor.client.IPlayerLoginResp): simplegoactor.client.PlayerLoginResp;

            /**
             * Encodes the specified PlayerLoginResp message. Does not implicitly {@link simplegoactor.client.PlayerLoginResp.verify|verify} messages.
             * @param message PlayerLoginResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IPlayerLoginResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified PlayerLoginResp message, length delimited. Does not implicitly {@link simplegoactor.client.PlayerLoginResp.verify|verify} messages.
             * @param message PlayerLoginResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IPlayerLoginResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a PlayerLoginResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns PlayerLoginResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.PlayerLoginResp;

            /**
             * Decodes a PlayerLoginResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns PlayerLoginResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.PlayerLoginResp;

            /**
             * Verifies a PlayerLoginResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a PlayerLoginResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns PlayerLoginResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.PlayerLoginResp;

            /**
             * Creates a plain object from a PlayerLoginResp message. Also converts values to other types if specified.
             * @param message PlayerLoginResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.PlayerLoginResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this PlayerLoginResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for PlayerLoginResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a CreateRoleReq. */
        interface ICreateRoleReq {

            /** CreateRoleReq nickname */
            nickname?: (string|null);

            /** CreateRoleReq sex */
            sex?: (number|null);
        }

        /** Represents a CreateRoleReq. */
        class CreateRoleReq implements ICreateRoleReq {

            /**
             * Constructs a new CreateRoleReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.ICreateRoleReq);

            /** CreateRoleReq nickname. */
            public nickname: string;

            /** CreateRoleReq sex. */
            public sex: number;

            /**
             * Creates a new CreateRoleReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns CreateRoleReq instance
             */
            public static create(properties?: simplegoactor.client.ICreateRoleReq): simplegoactor.client.CreateRoleReq;

            /**
             * Encodes the specified CreateRoleReq message. Does not implicitly {@link simplegoactor.client.CreateRoleReq.verify|verify} messages.
             * @param message CreateRoleReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.ICreateRoleReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified CreateRoleReq message, length delimited. Does not implicitly {@link simplegoactor.client.CreateRoleReq.verify|verify} messages.
             * @param message CreateRoleReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.ICreateRoleReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a CreateRoleReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns CreateRoleReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.CreateRoleReq;

            /**
             * Decodes a CreateRoleReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns CreateRoleReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.CreateRoleReq;

            /**
             * Verifies a CreateRoleReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a CreateRoleReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns CreateRoleReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.CreateRoleReq;

            /**
             * Creates a plain object from a CreateRoleReq message. Also converts values to other types if specified.
             * @param message CreateRoleReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.CreateRoleReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this CreateRoleReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for CreateRoleReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a CreateRoleResp. */
        interface ICreateRoleResp {

            /** CreateRoleResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** CreateRoleResp brief */
            brief?: (simplegoactor.client.IPlayerBrief|null);
        }

        /** Represents a CreateRoleResp. */
        class CreateRoleResp implements ICreateRoleResp {

            /**
             * Constructs a new CreateRoleResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.ICreateRoleResp);

            /** CreateRoleResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** CreateRoleResp brief. */
            public brief?: (simplegoactor.client.IPlayerBrief|null);

            /**
             * Creates a new CreateRoleResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns CreateRoleResp instance
             */
            public static create(properties?: simplegoactor.client.ICreateRoleResp): simplegoactor.client.CreateRoleResp;

            /**
             * Encodes the specified CreateRoleResp message. Does not implicitly {@link simplegoactor.client.CreateRoleResp.verify|verify} messages.
             * @param message CreateRoleResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.ICreateRoleResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified CreateRoleResp message, length delimited. Does not implicitly {@link simplegoactor.client.CreateRoleResp.verify|verify} messages.
             * @param message CreateRoleResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.ICreateRoleResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a CreateRoleResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns CreateRoleResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.CreateRoleResp;

            /**
             * Decodes a CreateRoleResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns CreateRoleResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.CreateRoleResp;

            /**
             * Verifies a CreateRoleResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a CreateRoleResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns CreateRoleResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.CreateRoleResp;

            /**
             * Creates a plain object from a CreateRoleResp message. Also converts values to other types if specified.
             * @param message CreateRoleResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.CreateRoleResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this CreateRoleResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for CreateRoleResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a PlayerInfoPush. */
        interface IPlayerInfoPush {

            /** PlayerInfoPush brief */
            brief?: (simplegoactor.client.IPlayerBrief|null);

            /** PlayerInfoPush serverTimeMs */
            serverTimeMs?: (number|Long|null);
        }

        /** Represents a PlayerInfoPush. */
        class PlayerInfoPush implements IPlayerInfoPush {

            /**
             * Constructs a new PlayerInfoPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IPlayerInfoPush);

            /** PlayerInfoPush brief. */
            public brief?: (simplegoactor.client.IPlayerBrief|null);

            /** PlayerInfoPush serverTimeMs. */
            public serverTimeMs: (number|Long);

            /**
             * Creates a new PlayerInfoPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns PlayerInfoPush instance
             */
            public static create(properties?: simplegoactor.client.IPlayerInfoPush): simplegoactor.client.PlayerInfoPush;

            /**
             * Encodes the specified PlayerInfoPush message. Does not implicitly {@link simplegoactor.client.PlayerInfoPush.verify|verify} messages.
             * @param message PlayerInfoPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IPlayerInfoPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified PlayerInfoPush message, length delimited. Does not implicitly {@link simplegoactor.client.PlayerInfoPush.verify|verify} messages.
             * @param message PlayerInfoPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IPlayerInfoPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a PlayerInfoPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns PlayerInfoPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.PlayerInfoPush;

            /**
             * Decodes a PlayerInfoPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns PlayerInfoPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.PlayerInfoPush;

            /**
             * Verifies a PlayerInfoPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a PlayerInfoPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns PlayerInfoPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.PlayerInfoPush;

            /**
             * Creates a plain object from a PlayerInfoPush message. Also converts values to other types if specified.
             * @param message PlayerInfoPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.PlayerInfoPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this PlayerInfoPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for PlayerInfoPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of an AccountKickedPush. */
        interface IAccountKickedPush {

            /** AccountKickedPush reason */
            reason?: (simplegoactor.client.LogoutReason|null);

            /** AccountKickedPush message */
            message?: (string|null);
        }

        /** Represents an AccountKickedPush. */
        class AccountKickedPush implements IAccountKickedPush {

            /**
             * Constructs a new AccountKickedPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IAccountKickedPush);

            /** AccountKickedPush reason. */
            public reason: simplegoactor.client.LogoutReason;

            /** AccountKickedPush message. */
            public message: string;

            /**
             * Creates a new AccountKickedPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns AccountKickedPush instance
             */
            public static create(properties?: simplegoactor.client.IAccountKickedPush): simplegoactor.client.AccountKickedPush;

            /**
             * Encodes the specified AccountKickedPush message. Does not implicitly {@link simplegoactor.client.AccountKickedPush.verify|verify} messages.
             * @param message AccountKickedPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IAccountKickedPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified AccountKickedPush message, length delimited. Does not implicitly {@link simplegoactor.client.AccountKickedPush.verify|verify} messages.
             * @param message AccountKickedPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IAccountKickedPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an AccountKickedPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns AccountKickedPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.AccountKickedPush;

            /**
             * Decodes an AccountKickedPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns AccountKickedPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.AccountKickedPush;

            /**
             * Verifies an AccountKickedPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an AccountKickedPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns AccountKickedPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.AccountKickedPush;

            /**
             * Creates a plain object from an AccountKickedPush message. Also converts values to other types if specified.
             * @param message AccountKickedPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.AccountKickedPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this AccountKickedPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for AccountKickedPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ClockSyncPush. */
        interface IClockSyncPush {

            /** ClockSyncPush serverTimeMs */
            serverTimeMs?: (number|Long|null);

            /** ClockSyncPush offsetMs */
            offsetMs?: (number|Long|null);
        }

        /** Represents a ClockSyncPush. */
        class ClockSyncPush implements IClockSyncPush {

            /**
             * Constructs a new ClockSyncPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IClockSyncPush);

            /** ClockSyncPush serverTimeMs. */
            public serverTimeMs: (number|Long);

            /** ClockSyncPush offsetMs. */
            public offsetMs: (number|Long);

            /**
             * Creates a new ClockSyncPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ClockSyncPush instance
             */
            public static create(properties?: simplegoactor.client.IClockSyncPush): simplegoactor.client.ClockSyncPush;

            /**
             * Encodes the specified ClockSyncPush message. Does not implicitly {@link simplegoactor.client.ClockSyncPush.verify|verify} messages.
             * @param message ClockSyncPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IClockSyncPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ClockSyncPush message, length delimited. Does not implicitly {@link simplegoactor.client.ClockSyncPush.verify|verify} messages.
             * @param message ClockSyncPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IClockSyncPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ClockSyncPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ClockSyncPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.ClockSyncPush;

            /**
             * Decodes a ClockSyncPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ClockSyncPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.ClockSyncPush;

            /**
             * Verifies a ClockSyncPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ClockSyncPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ClockSyncPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.ClockSyncPush;

            /**
             * Creates a plain object from a ClockSyncPush message. Also converts values to other types if specified.
             * @param message ClockSyncPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.ClockSyncPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ClockSyncPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ClockSyncPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** LogoutReason enum. */
        enum LogoutReason {
            LOGOUT_REASON_NONE = 0,
            LOGOUT_OTHER_LOGIN = 1,
            LOGOUT_SERVER_SHUTDOWN = 2,
            LOGOUT_HEARTBEAT_TIMEOUT = 3,
            LOGOUT_ADMIN_KICK = 4
        }

        /** Properties of a GetPlayerStatusReq. */
        interface IGetPlayerStatusReq {
        }

        /** Represents a GetPlayerStatusReq. */
        class GetPlayerStatusReq implements IGetPlayerStatusReq {

            /**
             * Constructs a new GetPlayerStatusReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IGetPlayerStatusReq);

            /**
             * Creates a new GetPlayerStatusReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GetPlayerStatusReq instance
             */
            public static create(properties?: simplegoactor.client.IGetPlayerStatusReq): simplegoactor.client.GetPlayerStatusReq;

            /**
             * Encodes the specified GetPlayerStatusReq message. Does not implicitly {@link simplegoactor.client.GetPlayerStatusReq.verify|verify} messages.
             * @param message GetPlayerStatusReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IGetPlayerStatusReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GetPlayerStatusReq message, length delimited. Does not implicitly {@link simplegoactor.client.GetPlayerStatusReq.verify|verify} messages.
             * @param message GetPlayerStatusReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IGetPlayerStatusReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GetPlayerStatusReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GetPlayerStatusReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.GetPlayerStatusReq;

            /**
             * Decodes a GetPlayerStatusReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GetPlayerStatusReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.GetPlayerStatusReq;

            /**
             * Verifies a GetPlayerStatusReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GetPlayerStatusReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GetPlayerStatusReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.GetPlayerStatusReq;

            /**
             * Creates a plain object from a GetPlayerStatusReq message. Also converts values to other types if specified.
             * @param message GetPlayerStatusReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.GetPlayerStatusReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GetPlayerStatusReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GetPlayerStatusReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a GetPlayerStatusResp. */
        interface IGetPlayerStatusResp {

            /** GetPlayerStatusResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** GetPlayerStatusResp coins */
            coins?: (number|Long|null);

            /** GetPlayerStatusResp beans */
            beans?: (number|Long|null);

            /** GetPlayerStatusResp speakers */
            speakers?: (number|null);

            /** GetPlayerStatusResp activeAreaId */
            activeAreaId?: (number|null);

            /** GetPlayerStatusResp activeRoomId */
            activeRoomId?: (string|null);
        }

        /** Represents a GetPlayerStatusResp. */
        class GetPlayerStatusResp implements IGetPlayerStatusResp {

            /**
             * Constructs a new GetPlayerStatusResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IGetPlayerStatusResp);

            /** GetPlayerStatusResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** GetPlayerStatusResp coins. */
            public coins: (number|Long);

            /** GetPlayerStatusResp beans. */
            public beans: (number|Long);

            /** GetPlayerStatusResp speakers. */
            public speakers: number;

            /** GetPlayerStatusResp activeAreaId. */
            public activeAreaId: number;

            /** GetPlayerStatusResp activeRoomId. */
            public activeRoomId: string;

            /**
             * Creates a new GetPlayerStatusResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GetPlayerStatusResp instance
             */
            public static create(properties?: simplegoactor.client.IGetPlayerStatusResp): simplegoactor.client.GetPlayerStatusResp;

            /**
             * Encodes the specified GetPlayerStatusResp message. Does not implicitly {@link simplegoactor.client.GetPlayerStatusResp.verify|verify} messages.
             * @param message GetPlayerStatusResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IGetPlayerStatusResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GetPlayerStatusResp message, length delimited. Does not implicitly {@link simplegoactor.client.GetPlayerStatusResp.verify|verify} messages.
             * @param message GetPlayerStatusResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IGetPlayerStatusResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GetPlayerStatusResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GetPlayerStatusResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.GetPlayerStatusResp;

            /**
             * Decodes a GetPlayerStatusResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GetPlayerStatusResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.GetPlayerStatusResp;

            /**
             * Verifies a GetPlayerStatusResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GetPlayerStatusResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GetPlayerStatusResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.GetPlayerStatusResp;

            /**
             * Creates a plain object from a GetPlayerStatusResp message. Also converts values to other types if specified.
             * @param message GetPlayerStatusResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.GetPlayerStatusResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GetPlayerStatusResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GetPlayerStatusResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a GetAreaHallListReq. */
        interface IGetAreaHallListReq {
        }

        /** Represents a GetAreaHallListReq. */
        class GetAreaHallListReq implements IGetAreaHallListReq {

            /**
             * Constructs a new GetAreaHallListReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IGetAreaHallListReq);

            /**
             * Creates a new GetAreaHallListReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GetAreaHallListReq instance
             */
            public static create(properties?: simplegoactor.client.IGetAreaHallListReq): simplegoactor.client.GetAreaHallListReq;

            /**
             * Encodes the specified GetAreaHallListReq message. Does not implicitly {@link simplegoactor.client.GetAreaHallListReq.verify|verify} messages.
             * @param message GetAreaHallListReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IGetAreaHallListReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GetAreaHallListReq message, length delimited. Does not implicitly {@link simplegoactor.client.GetAreaHallListReq.verify|verify} messages.
             * @param message GetAreaHallListReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IGetAreaHallListReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GetAreaHallListReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GetAreaHallListReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.GetAreaHallListReq;

            /**
             * Decodes a GetAreaHallListReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GetAreaHallListReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.GetAreaHallListReq;

            /**
             * Verifies a GetAreaHallListReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GetAreaHallListReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GetAreaHallListReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.GetAreaHallListReq;

            /**
             * Creates a plain object from a GetAreaHallListReq message. Also converts values to other types if specified.
             * @param message GetAreaHallListReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.GetAreaHallListReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GetAreaHallListReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GetAreaHallListReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a GetAreaHallListResp. */
        interface IGetAreaHallListResp {

            /** GetAreaHallListResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** GetAreaHallListResp areas */
            areas?: (simplegoactor.client.IAreaHallInfo[]|null);
        }

        /** Represents a GetAreaHallListResp. */
        class GetAreaHallListResp implements IGetAreaHallListResp {

            /**
             * Constructs a new GetAreaHallListResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IGetAreaHallListResp);

            /** GetAreaHallListResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** GetAreaHallListResp areas. */
            public areas: simplegoactor.client.IAreaHallInfo[];

            /**
             * Creates a new GetAreaHallListResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GetAreaHallListResp instance
             */
            public static create(properties?: simplegoactor.client.IGetAreaHallListResp): simplegoactor.client.GetAreaHallListResp;

            /**
             * Encodes the specified GetAreaHallListResp message. Does not implicitly {@link simplegoactor.client.GetAreaHallListResp.verify|verify} messages.
             * @param message GetAreaHallListResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IGetAreaHallListResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GetAreaHallListResp message, length delimited. Does not implicitly {@link simplegoactor.client.GetAreaHallListResp.verify|verify} messages.
             * @param message GetAreaHallListResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IGetAreaHallListResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GetAreaHallListResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GetAreaHallListResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.GetAreaHallListResp;

            /**
             * Decodes a GetAreaHallListResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GetAreaHallListResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.GetAreaHallListResp;

            /**
             * Verifies a GetAreaHallListResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GetAreaHallListResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GetAreaHallListResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.GetAreaHallListResp;

            /**
             * Creates a plain object from a GetAreaHallListResp message. Also converts values to other types if specified.
             * @param message GetAreaHallListResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.GetAreaHallListResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GetAreaHallListResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GetAreaHallListResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of an EnterAreaHallReq. */
        interface IEnterAreaHallReq {

            /** EnterAreaHallReq areaId */
            areaId?: (number|null);
        }

        /** Represents an EnterAreaHallReq. */
        class EnterAreaHallReq implements IEnterAreaHallReq {

            /**
             * Constructs a new EnterAreaHallReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IEnterAreaHallReq);

            /** EnterAreaHallReq areaId. */
            public areaId: number;

            /**
             * Creates a new EnterAreaHallReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns EnterAreaHallReq instance
             */
            public static create(properties?: simplegoactor.client.IEnterAreaHallReq): simplegoactor.client.EnterAreaHallReq;

            /**
             * Encodes the specified EnterAreaHallReq message. Does not implicitly {@link simplegoactor.client.EnterAreaHallReq.verify|verify} messages.
             * @param message EnterAreaHallReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IEnterAreaHallReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified EnterAreaHallReq message, length delimited. Does not implicitly {@link simplegoactor.client.EnterAreaHallReq.verify|verify} messages.
             * @param message EnterAreaHallReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IEnterAreaHallReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an EnterAreaHallReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns EnterAreaHallReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.EnterAreaHallReq;

            /**
             * Decodes an EnterAreaHallReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns EnterAreaHallReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.EnterAreaHallReq;

            /**
             * Verifies an EnterAreaHallReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an EnterAreaHallReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns EnterAreaHallReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.EnterAreaHallReq;

            /**
             * Creates a plain object from an EnterAreaHallReq message. Also converts values to other types if specified.
             * @param message EnterAreaHallReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.EnterAreaHallReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this EnterAreaHallReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for EnterAreaHallReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of an EnterAreaHallResp. */
        interface IEnterAreaHallResp {

            /** EnterAreaHallResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** EnterAreaHallResp areaId */
            areaId?: (number|null);

            /** EnterAreaHallResp customRoomPage */
            customRoomPage?: (simplegoactor.client.ICustomRoomPageData|null);
        }

        /** Represents an EnterAreaHallResp. */
        class EnterAreaHallResp implements IEnterAreaHallResp {

            /**
             * Constructs a new EnterAreaHallResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IEnterAreaHallResp);

            /** EnterAreaHallResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** EnterAreaHallResp areaId. */
            public areaId: number;

            /** EnterAreaHallResp customRoomPage. */
            public customRoomPage?: (simplegoactor.client.ICustomRoomPageData|null);

            /**
             * Creates a new EnterAreaHallResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns EnterAreaHallResp instance
             */
            public static create(properties?: simplegoactor.client.IEnterAreaHallResp): simplegoactor.client.EnterAreaHallResp;

            /**
             * Encodes the specified EnterAreaHallResp message. Does not implicitly {@link simplegoactor.client.EnterAreaHallResp.verify|verify} messages.
             * @param message EnterAreaHallResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IEnterAreaHallResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified EnterAreaHallResp message, length delimited. Does not implicitly {@link simplegoactor.client.EnterAreaHallResp.verify|verify} messages.
             * @param message EnterAreaHallResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IEnterAreaHallResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an EnterAreaHallResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns EnterAreaHallResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.EnterAreaHallResp;

            /**
             * Decodes an EnterAreaHallResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns EnterAreaHallResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.EnterAreaHallResp;

            /**
             * Verifies an EnterAreaHallResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an EnterAreaHallResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns EnterAreaHallResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.EnterAreaHallResp;

            /**
             * Creates a plain object from an EnterAreaHallResp message. Also converts values to other types if specified.
             * @param message EnterAreaHallResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.EnterAreaHallResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this EnterAreaHallResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for EnterAreaHallResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a LeaveAreaHallReq. */
        interface ILeaveAreaHallReq {
        }

        /** Represents a LeaveAreaHallReq. */
        class LeaveAreaHallReq implements ILeaveAreaHallReq {

            /**
             * Constructs a new LeaveAreaHallReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.ILeaveAreaHallReq);

            /**
             * Creates a new LeaveAreaHallReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns LeaveAreaHallReq instance
             */
            public static create(properties?: simplegoactor.client.ILeaveAreaHallReq): simplegoactor.client.LeaveAreaHallReq;

            /**
             * Encodes the specified LeaveAreaHallReq message. Does not implicitly {@link simplegoactor.client.LeaveAreaHallReq.verify|verify} messages.
             * @param message LeaveAreaHallReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.ILeaveAreaHallReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified LeaveAreaHallReq message, length delimited. Does not implicitly {@link simplegoactor.client.LeaveAreaHallReq.verify|verify} messages.
             * @param message LeaveAreaHallReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.ILeaveAreaHallReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a LeaveAreaHallReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns LeaveAreaHallReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.LeaveAreaHallReq;

            /**
             * Decodes a LeaveAreaHallReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns LeaveAreaHallReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.LeaveAreaHallReq;

            /**
             * Verifies a LeaveAreaHallReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a LeaveAreaHallReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns LeaveAreaHallReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.LeaveAreaHallReq;

            /**
             * Creates a plain object from a LeaveAreaHallReq message. Also converts values to other types if specified.
             * @param message LeaveAreaHallReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.LeaveAreaHallReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this LeaveAreaHallReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for LeaveAreaHallReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a LeaveAreaHallResp. */
        interface ILeaveAreaHallResp {

            /** LeaveAreaHallResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** LeaveAreaHallResp areas */
            areas?: (simplegoactor.client.IAreaHallInfo[]|null);
        }

        /** Represents a LeaveAreaHallResp. */
        class LeaveAreaHallResp implements ILeaveAreaHallResp {

            /**
             * Constructs a new LeaveAreaHallResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.ILeaveAreaHallResp);

            /** LeaveAreaHallResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** LeaveAreaHallResp areas. */
            public areas: simplegoactor.client.IAreaHallInfo[];

            /**
             * Creates a new LeaveAreaHallResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns LeaveAreaHallResp instance
             */
            public static create(properties?: simplegoactor.client.ILeaveAreaHallResp): simplegoactor.client.LeaveAreaHallResp;

            /**
             * Encodes the specified LeaveAreaHallResp message. Does not implicitly {@link simplegoactor.client.LeaveAreaHallResp.verify|verify} messages.
             * @param message LeaveAreaHallResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.ILeaveAreaHallResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified LeaveAreaHallResp message, length delimited. Does not implicitly {@link simplegoactor.client.LeaveAreaHallResp.verify|verify} messages.
             * @param message LeaveAreaHallResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.ILeaveAreaHallResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a LeaveAreaHallResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns LeaveAreaHallResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.LeaveAreaHallResp;

            /**
             * Decodes a LeaveAreaHallResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns LeaveAreaHallResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.LeaveAreaHallResp;

            /**
             * Verifies a LeaveAreaHallResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a LeaveAreaHallResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns LeaveAreaHallResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.LeaveAreaHallResp;

            /**
             * Creates a plain object from a LeaveAreaHallResp message. Also converts values to other types if specified.
             * @param message LeaveAreaHallResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.LeaveAreaHallResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this LeaveAreaHallResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for LeaveAreaHallResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ListCustomRoomsReq. */
        interface IListCustomRoomsReq {

            /** ListCustomRoomsReq page */
            page?: (number|null);

            /** ListCustomRoomsReq pageSize */
            pageSize?: (number|null);
        }

        /** Represents a ListCustomRoomsReq. */
        class ListCustomRoomsReq implements IListCustomRoomsReq {

            /**
             * Constructs a new ListCustomRoomsReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IListCustomRoomsReq);

            /** ListCustomRoomsReq page. */
            public page: number;

            /** ListCustomRoomsReq pageSize. */
            public pageSize: number;

            /**
             * Creates a new ListCustomRoomsReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ListCustomRoomsReq instance
             */
            public static create(properties?: simplegoactor.client.IListCustomRoomsReq): simplegoactor.client.ListCustomRoomsReq;

            /**
             * Encodes the specified ListCustomRoomsReq message. Does not implicitly {@link simplegoactor.client.ListCustomRoomsReq.verify|verify} messages.
             * @param message ListCustomRoomsReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IListCustomRoomsReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ListCustomRoomsReq message, length delimited. Does not implicitly {@link simplegoactor.client.ListCustomRoomsReq.verify|verify} messages.
             * @param message ListCustomRoomsReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IListCustomRoomsReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ListCustomRoomsReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ListCustomRoomsReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.ListCustomRoomsReq;

            /**
             * Decodes a ListCustomRoomsReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ListCustomRoomsReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.ListCustomRoomsReq;

            /**
             * Verifies a ListCustomRoomsReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ListCustomRoomsReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ListCustomRoomsReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.ListCustomRoomsReq;

            /**
             * Creates a plain object from a ListCustomRoomsReq message. Also converts values to other types if specified.
             * @param message ListCustomRoomsReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.ListCustomRoomsReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ListCustomRoomsReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ListCustomRoomsReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ListCustomRoomsResp. */
        interface IListCustomRoomsResp {

            /** ListCustomRoomsResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** ListCustomRoomsResp customRoomPage */
            customRoomPage?: (simplegoactor.client.ICustomRoomPageData|null);
        }

        /** Represents a ListCustomRoomsResp. */
        class ListCustomRoomsResp implements IListCustomRoomsResp {

            /**
             * Constructs a new ListCustomRoomsResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IListCustomRoomsResp);

            /** ListCustomRoomsResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** ListCustomRoomsResp customRoomPage. */
            public customRoomPage?: (simplegoactor.client.ICustomRoomPageData|null);

            /**
             * Creates a new ListCustomRoomsResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ListCustomRoomsResp instance
             */
            public static create(properties?: simplegoactor.client.IListCustomRoomsResp): simplegoactor.client.ListCustomRoomsResp;

            /**
             * Encodes the specified ListCustomRoomsResp message. Does not implicitly {@link simplegoactor.client.ListCustomRoomsResp.verify|verify} messages.
             * @param message ListCustomRoomsResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IListCustomRoomsResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ListCustomRoomsResp message, length delimited. Does not implicitly {@link simplegoactor.client.ListCustomRoomsResp.verify|verify} messages.
             * @param message ListCustomRoomsResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IListCustomRoomsResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ListCustomRoomsResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ListCustomRoomsResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.ListCustomRoomsResp;

            /**
             * Decodes a ListCustomRoomsResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ListCustomRoomsResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.ListCustomRoomsResp;

            /**
             * Verifies a ListCustomRoomsResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ListCustomRoomsResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ListCustomRoomsResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.ListCustomRoomsResp;

            /**
             * Creates a plain object from a ListCustomRoomsResp message. Also converts values to other types if specified.
             * @param message ListCustomRoomsResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.ListCustomRoomsResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ListCustomRoomsResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ListCustomRoomsResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a CreateCustomRoomReq. */
        interface ICreateCustomRoomReq {

            /** CreateCustomRoomReq baseMoney */
            baseMoney?: (number|Long|null);

            /** CreateCustomRoomReq password */
            password?: (string|null);
        }

        /** Represents a CreateCustomRoomReq. */
        class CreateCustomRoomReq implements ICreateCustomRoomReq {

            /**
             * Constructs a new CreateCustomRoomReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.ICreateCustomRoomReq);

            /** CreateCustomRoomReq baseMoney. */
            public baseMoney: (number|Long);

            /** CreateCustomRoomReq password. */
            public password: string;

            /**
             * Creates a new CreateCustomRoomReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns CreateCustomRoomReq instance
             */
            public static create(properties?: simplegoactor.client.ICreateCustomRoomReq): simplegoactor.client.CreateCustomRoomReq;

            /**
             * Encodes the specified CreateCustomRoomReq message. Does not implicitly {@link simplegoactor.client.CreateCustomRoomReq.verify|verify} messages.
             * @param message CreateCustomRoomReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.ICreateCustomRoomReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified CreateCustomRoomReq message, length delimited. Does not implicitly {@link simplegoactor.client.CreateCustomRoomReq.verify|verify} messages.
             * @param message CreateCustomRoomReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.ICreateCustomRoomReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a CreateCustomRoomReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns CreateCustomRoomReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.CreateCustomRoomReq;

            /**
             * Decodes a CreateCustomRoomReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns CreateCustomRoomReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.CreateCustomRoomReq;

            /**
             * Verifies a CreateCustomRoomReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a CreateCustomRoomReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns CreateCustomRoomReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.CreateCustomRoomReq;

            /**
             * Creates a plain object from a CreateCustomRoomReq message. Also converts values to other types if specified.
             * @param message CreateCustomRoomReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.CreateCustomRoomReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this CreateCustomRoomReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for CreateCustomRoomReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a CreateCustomRoomResp. */
        interface ICreateCustomRoomResp {

            /** CreateCustomRoomResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** CreateCustomRoomResp room */
            room?: (simplegoactor.client.IRoomSnapshot|null);
        }

        /** Represents a CreateCustomRoomResp. */
        class CreateCustomRoomResp implements ICreateCustomRoomResp {

            /**
             * Constructs a new CreateCustomRoomResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.ICreateCustomRoomResp);

            /** CreateCustomRoomResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** CreateCustomRoomResp room. */
            public room?: (simplegoactor.client.IRoomSnapshot|null);

            /**
             * Creates a new CreateCustomRoomResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns CreateCustomRoomResp instance
             */
            public static create(properties?: simplegoactor.client.ICreateCustomRoomResp): simplegoactor.client.CreateCustomRoomResp;

            /**
             * Encodes the specified CreateCustomRoomResp message. Does not implicitly {@link simplegoactor.client.CreateCustomRoomResp.verify|verify} messages.
             * @param message CreateCustomRoomResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.ICreateCustomRoomResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified CreateCustomRoomResp message, length delimited. Does not implicitly {@link simplegoactor.client.CreateCustomRoomResp.verify|verify} messages.
             * @param message CreateCustomRoomResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.ICreateCustomRoomResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a CreateCustomRoomResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns CreateCustomRoomResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.CreateCustomRoomResp;

            /**
             * Decodes a CreateCustomRoomResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns CreateCustomRoomResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.CreateCustomRoomResp;

            /**
             * Verifies a CreateCustomRoomResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a CreateCustomRoomResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns CreateCustomRoomResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.CreateCustomRoomResp;

            /**
             * Creates a plain object from a CreateCustomRoomResp message. Also converts values to other types if specified.
             * @param message CreateCustomRoomResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.CreateCustomRoomResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this CreateCustomRoomResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for CreateCustomRoomResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of an EnterCustomRoomReq. */
        interface IEnterCustomRoomReq {

            /** EnterCustomRoomReq roomId */
            roomId?: (string|null);

            /** EnterCustomRoomReq password */
            password?: (string|null);
        }

        /** Represents an EnterCustomRoomReq. */
        class EnterCustomRoomReq implements IEnterCustomRoomReq {

            /**
             * Constructs a new EnterCustomRoomReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IEnterCustomRoomReq);

            /** EnterCustomRoomReq roomId. */
            public roomId: string;

            /** EnterCustomRoomReq password. */
            public password: string;

            /**
             * Creates a new EnterCustomRoomReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns EnterCustomRoomReq instance
             */
            public static create(properties?: simplegoactor.client.IEnterCustomRoomReq): simplegoactor.client.EnterCustomRoomReq;

            /**
             * Encodes the specified EnterCustomRoomReq message. Does not implicitly {@link simplegoactor.client.EnterCustomRoomReq.verify|verify} messages.
             * @param message EnterCustomRoomReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IEnterCustomRoomReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified EnterCustomRoomReq message, length delimited. Does not implicitly {@link simplegoactor.client.EnterCustomRoomReq.verify|verify} messages.
             * @param message EnterCustomRoomReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IEnterCustomRoomReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an EnterCustomRoomReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns EnterCustomRoomReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.EnterCustomRoomReq;

            /**
             * Decodes an EnterCustomRoomReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns EnterCustomRoomReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.EnterCustomRoomReq;

            /**
             * Verifies an EnterCustomRoomReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an EnterCustomRoomReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns EnterCustomRoomReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.EnterCustomRoomReq;

            /**
             * Creates a plain object from an EnterCustomRoomReq message. Also converts values to other types if specified.
             * @param message EnterCustomRoomReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.EnterCustomRoomReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this EnterCustomRoomReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for EnterCustomRoomReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of an EnterCustomRoomResp. */
        interface IEnterCustomRoomResp {

            /** EnterCustomRoomResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** EnterCustomRoomResp room */
            room?: (simplegoactor.client.IRoomSnapshot|null);
        }

        /** Represents an EnterCustomRoomResp. */
        class EnterCustomRoomResp implements IEnterCustomRoomResp {

            /**
             * Constructs a new EnterCustomRoomResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IEnterCustomRoomResp);

            /** EnterCustomRoomResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** EnterCustomRoomResp room. */
            public room?: (simplegoactor.client.IRoomSnapshot|null);

            /**
             * Creates a new EnterCustomRoomResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns EnterCustomRoomResp instance
             */
            public static create(properties?: simplegoactor.client.IEnterCustomRoomResp): simplegoactor.client.EnterCustomRoomResp;

            /**
             * Encodes the specified EnterCustomRoomResp message. Does not implicitly {@link simplegoactor.client.EnterCustomRoomResp.verify|verify} messages.
             * @param message EnterCustomRoomResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IEnterCustomRoomResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified EnterCustomRoomResp message, length delimited. Does not implicitly {@link simplegoactor.client.EnterCustomRoomResp.verify|verify} messages.
             * @param message EnterCustomRoomResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IEnterCustomRoomResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an EnterCustomRoomResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns EnterCustomRoomResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.EnterCustomRoomResp;

            /**
             * Decodes an EnterCustomRoomResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns EnterCustomRoomResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.EnterCustomRoomResp;

            /**
             * Verifies an EnterCustomRoomResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an EnterCustomRoomResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns EnterCustomRoomResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.EnterCustomRoomResp;

            /**
             * Creates a plain object from an EnterCustomRoomResp message. Also converts values to other types if specified.
             * @param message EnterCustomRoomResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.EnterCustomRoomResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this EnterCustomRoomResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for EnterCustomRoomResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ReconnectRoomReq. */
        interface IReconnectRoomReq {

            /** ReconnectRoomReq roomId */
            roomId?: (string|null);
        }

        /** Represents a ReconnectRoomReq. */
        class ReconnectRoomReq implements IReconnectRoomReq {

            /**
             * Constructs a new ReconnectRoomReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IReconnectRoomReq);

            /** ReconnectRoomReq roomId. */
            public roomId: string;

            /**
             * Creates a new ReconnectRoomReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ReconnectRoomReq instance
             */
            public static create(properties?: simplegoactor.client.IReconnectRoomReq): simplegoactor.client.ReconnectRoomReq;

            /**
             * Encodes the specified ReconnectRoomReq message. Does not implicitly {@link simplegoactor.client.ReconnectRoomReq.verify|verify} messages.
             * @param message ReconnectRoomReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IReconnectRoomReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ReconnectRoomReq message, length delimited. Does not implicitly {@link simplegoactor.client.ReconnectRoomReq.verify|verify} messages.
             * @param message ReconnectRoomReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IReconnectRoomReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ReconnectRoomReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ReconnectRoomReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.ReconnectRoomReq;

            /**
             * Decodes a ReconnectRoomReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ReconnectRoomReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.ReconnectRoomReq;

            /**
             * Verifies a ReconnectRoomReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ReconnectRoomReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ReconnectRoomReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.ReconnectRoomReq;

            /**
             * Creates a plain object from a ReconnectRoomReq message. Also converts values to other types if specified.
             * @param message ReconnectRoomReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.ReconnectRoomReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ReconnectRoomReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ReconnectRoomReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ReconnectRoomResp. */
        interface IReconnectRoomResp {

            /** ReconnectRoomResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** ReconnectRoomResp room */
            room?: (simplegoactor.client.IRoomSnapshot|null);
        }

        /** Represents a ReconnectRoomResp. */
        class ReconnectRoomResp implements IReconnectRoomResp {

            /**
             * Constructs a new ReconnectRoomResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IReconnectRoomResp);

            /** ReconnectRoomResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** ReconnectRoomResp room. */
            public room?: (simplegoactor.client.IRoomSnapshot|null);

            /**
             * Creates a new ReconnectRoomResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ReconnectRoomResp instance
             */
            public static create(properties?: simplegoactor.client.IReconnectRoomResp): simplegoactor.client.ReconnectRoomResp;

            /**
             * Encodes the specified ReconnectRoomResp message. Does not implicitly {@link simplegoactor.client.ReconnectRoomResp.verify|verify} messages.
             * @param message ReconnectRoomResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IReconnectRoomResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ReconnectRoomResp message, length delimited. Does not implicitly {@link simplegoactor.client.ReconnectRoomResp.verify|verify} messages.
             * @param message ReconnectRoomResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IReconnectRoomResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ReconnectRoomResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ReconnectRoomResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.ReconnectRoomResp;

            /**
             * Decodes a ReconnectRoomResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ReconnectRoomResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.ReconnectRoomResp;

            /**
             * Verifies a ReconnectRoomResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ReconnectRoomResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ReconnectRoomResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.ReconnectRoomResp;

            /**
             * Creates a plain object from a ReconnectRoomResp message. Also converts values to other types if specified.
             * @param message ReconnectRoomResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.ReconnectRoomResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ReconnectRoomResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ReconnectRoomResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a GetMallInfoReq. */
        interface IGetMallInfoReq {
        }

        /** Represents a GetMallInfoReq. */
        class GetMallInfoReq implements IGetMallInfoReq {

            /**
             * Constructs a new GetMallInfoReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IGetMallInfoReq);

            /**
             * Creates a new GetMallInfoReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GetMallInfoReq instance
             */
            public static create(properties?: simplegoactor.client.IGetMallInfoReq): simplegoactor.client.GetMallInfoReq;

            /**
             * Encodes the specified GetMallInfoReq message. Does not implicitly {@link simplegoactor.client.GetMallInfoReq.verify|verify} messages.
             * @param message GetMallInfoReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IGetMallInfoReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GetMallInfoReq message, length delimited. Does not implicitly {@link simplegoactor.client.GetMallInfoReq.verify|verify} messages.
             * @param message GetMallInfoReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IGetMallInfoReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GetMallInfoReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GetMallInfoReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.GetMallInfoReq;

            /**
             * Decodes a GetMallInfoReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GetMallInfoReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.GetMallInfoReq;

            /**
             * Verifies a GetMallInfoReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GetMallInfoReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GetMallInfoReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.GetMallInfoReq;

            /**
             * Creates a plain object from a GetMallInfoReq message. Also converts values to other types if specified.
             * @param message GetMallInfoReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.GetMallInfoReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GetMallInfoReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GetMallInfoReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a GetMallInfoResp. */
        interface IGetMallInfoResp {

            /** GetMallInfoResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** GetMallInfoResp coins */
            coins?: (number|Long|null);

            /** GetMallInfoResp beans */
            beans?: (number|Long|null);

            /** GetMallInfoResp speakers */
            speakers?: (number|null);

            /** GetMallInfoResp goods */
            goods?: (simplegoactor.client.IMallGoodItem[]|null);
        }

        /** Represents a GetMallInfoResp. */
        class GetMallInfoResp implements IGetMallInfoResp {

            /**
             * Constructs a new GetMallInfoResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IGetMallInfoResp);

            /** GetMallInfoResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** GetMallInfoResp coins. */
            public coins: (number|Long);

            /** GetMallInfoResp beans. */
            public beans: (number|Long);

            /** GetMallInfoResp speakers. */
            public speakers: number;

            /** GetMallInfoResp goods. */
            public goods: simplegoactor.client.IMallGoodItem[];

            /**
             * Creates a new GetMallInfoResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GetMallInfoResp instance
             */
            public static create(properties?: simplegoactor.client.IGetMallInfoResp): simplegoactor.client.GetMallInfoResp;

            /**
             * Encodes the specified GetMallInfoResp message. Does not implicitly {@link simplegoactor.client.GetMallInfoResp.verify|verify} messages.
             * @param message GetMallInfoResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IGetMallInfoResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GetMallInfoResp message, length delimited. Does not implicitly {@link simplegoactor.client.GetMallInfoResp.verify|verify} messages.
             * @param message GetMallInfoResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IGetMallInfoResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GetMallInfoResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GetMallInfoResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.GetMallInfoResp;

            /**
             * Decodes a GetMallInfoResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GetMallInfoResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.GetMallInfoResp;

            /**
             * Verifies a GetMallInfoResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GetMallInfoResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GetMallInfoResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.GetMallInfoResp;

            /**
             * Creates a plain object from a GetMallInfoResp message. Also converts values to other types if specified.
             * @param message GetMallInfoResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.GetMallInfoResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GetMallInfoResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GetMallInfoResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a BuyMallGoodReq. */
        interface IBuyMallGoodReq {

            /** BuyMallGoodReq itemId */
            itemId?: (number|null);

            /** BuyMallGoodReq count */
            count?: (number|null);
        }

        /** Represents a BuyMallGoodReq. */
        class BuyMallGoodReq implements IBuyMallGoodReq {

            /**
             * Constructs a new BuyMallGoodReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IBuyMallGoodReq);

            /** BuyMallGoodReq itemId. */
            public itemId: number;

            /** BuyMallGoodReq count. */
            public count: number;

            /**
             * Creates a new BuyMallGoodReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns BuyMallGoodReq instance
             */
            public static create(properties?: simplegoactor.client.IBuyMallGoodReq): simplegoactor.client.BuyMallGoodReq;

            /**
             * Encodes the specified BuyMallGoodReq message. Does not implicitly {@link simplegoactor.client.BuyMallGoodReq.verify|verify} messages.
             * @param message BuyMallGoodReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IBuyMallGoodReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified BuyMallGoodReq message, length delimited. Does not implicitly {@link simplegoactor.client.BuyMallGoodReq.verify|verify} messages.
             * @param message BuyMallGoodReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IBuyMallGoodReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a BuyMallGoodReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns BuyMallGoodReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.BuyMallGoodReq;

            /**
             * Decodes a BuyMallGoodReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns BuyMallGoodReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.BuyMallGoodReq;

            /**
             * Verifies a BuyMallGoodReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a BuyMallGoodReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns BuyMallGoodReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.BuyMallGoodReq;

            /**
             * Creates a plain object from a BuyMallGoodReq message. Also converts values to other types if specified.
             * @param message BuyMallGoodReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.BuyMallGoodReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this BuyMallGoodReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for BuyMallGoodReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a BuyMallGoodResp. */
        interface IBuyMallGoodResp {

            /** BuyMallGoodResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** BuyMallGoodResp coins */
            coins?: (number|Long|null);

            /** BuyMallGoodResp beans */
            beans?: (number|Long|null);

            /** BuyMallGoodResp speakers */
            speakers?: (number|null);

            /** BuyMallGoodResp gainCoins */
            gainCoins?: (number|Long|null);

            /** BuyMallGoodResp gainSpks */
            gainSpks?: (number|null);
        }

        /** Represents a BuyMallGoodResp. */
        class BuyMallGoodResp implements IBuyMallGoodResp {

            /**
             * Constructs a new BuyMallGoodResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IBuyMallGoodResp);

            /** BuyMallGoodResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** BuyMallGoodResp coins. */
            public coins: (number|Long);

            /** BuyMallGoodResp beans. */
            public beans: (number|Long);

            /** BuyMallGoodResp speakers. */
            public speakers: number;

            /** BuyMallGoodResp gainCoins. */
            public gainCoins: (number|Long);

            /** BuyMallGoodResp gainSpks. */
            public gainSpks: number;

            /**
             * Creates a new BuyMallGoodResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns BuyMallGoodResp instance
             */
            public static create(properties?: simplegoactor.client.IBuyMallGoodResp): simplegoactor.client.BuyMallGoodResp;

            /**
             * Encodes the specified BuyMallGoodResp message. Does not implicitly {@link simplegoactor.client.BuyMallGoodResp.verify|verify} messages.
             * @param message BuyMallGoodResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IBuyMallGoodResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified BuyMallGoodResp message, length delimited. Does not implicitly {@link simplegoactor.client.BuyMallGoodResp.verify|verify} messages.
             * @param message BuyMallGoodResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IBuyMallGoodResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a BuyMallGoodResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns BuyMallGoodResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.BuyMallGoodResp;

            /**
             * Decodes a BuyMallGoodResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns BuyMallGoodResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.BuyMallGoodResp;

            /**
             * Verifies a BuyMallGoodResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a BuyMallGoodResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns BuyMallGoodResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.BuyMallGoodResp;

            /**
             * Creates a plain object from a BuyMallGoodResp message. Also converts values to other types if specified.
             * @param message BuyMallGoodResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.BuyMallGoodResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this BuyMallGoodResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for BuyMallGoodResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a GetHistoryListReq. */
        interface IGetHistoryListReq {
        }

        /** Represents a GetHistoryListReq. */
        class GetHistoryListReq implements IGetHistoryListReq {

            /**
             * Constructs a new GetHistoryListReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IGetHistoryListReq);

            /**
             * Creates a new GetHistoryListReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GetHistoryListReq instance
             */
            public static create(properties?: simplegoactor.client.IGetHistoryListReq): simplegoactor.client.GetHistoryListReq;

            /**
             * Encodes the specified GetHistoryListReq message. Does not implicitly {@link simplegoactor.client.GetHistoryListReq.verify|verify} messages.
             * @param message GetHistoryListReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IGetHistoryListReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GetHistoryListReq message, length delimited. Does not implicitly {@link simplegoactor.client.GetHistoryListReq.verify|verify} messages.
             * @param message GetHistoryListReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IGetHistoryListReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GetHistoryListReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GetHistoryListReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.GetHistoryListReq;

            /**
             * Decodes a GetHistoryListReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GetHistoryListReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.GetHistoryListReq;

            /**
             * Verifies a GetHistoryListReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GetHistoryListReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GetHistoryListReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.GetHistoryListReq;

            /**
             * Creates a plain object from a GetHistoryListReq message. Also converts values to other types if specified.
             * @param message GetHistoryListReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.GetHistoryListReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GetHistoryListReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GetHistoryListReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a GetHistoryListResp. */
        interface IGetHistoryListResp {

            /** GetHistoryListResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** GetHistoryListResp history */
            history?: (simplegoactor.client.IRoomHistorySummary[]|null);
        }

        /** Represents a GetHistoryListResp. */
        class GetHistoryListResp implements IGetHistoryListResp {

            /**
             * Constructs a new GetHistoryListResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IGetHistoryListResp);

            /** GetHistoryListResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** GetHistoryListResp history. */
            public history: simplegoactor.client.IRoomHistorySummary[];

            /**
             * Creates a new GetHistoryListResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GetHistoryListResp instance
             */
            public static create(properties?: simplegoactor.client.IGetHistoryListResp): simplegoactor.client.GetHistoryListResp;

            /**
             * Encodes the specified GetHistoryListResp message. Does not implicitly {@link simplegoactor.client.GetHistoryListResp.verify|verify} messages.
             * @param message GetHistoryListResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IGetHistoryListResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GetHistoryListResp message, length delimited. Does not implicitly {@link simplegoactor.client.GetHistoryListResp.verify|verify} messages.
             * @param message GetHistoryListResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IGetHistoryListResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GetHistoryListResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GetHistoryListResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.GetHistoryListResp;

            /**
             * Decodes a GetHistoryListResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GetHistoryListResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.GetHistoryListResp;

            /**
             * Verifies a GetHistoryListResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GetHistoryListResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GetHistoryListResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.GetHistoryListResp;

            /**
             * Creates a plain object from a GetHistoryListResp message. Also converts values to other types if specified.
             * @param message GetHistoryListResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.GetHistoryListResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GetHistoryListResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GetHistoryListResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a GetRoomGamesReq. */
        interface IGetRoomGamesReq {

            /** GetRoomGamesReq roomUuid */
            roomUuid?: (string|null);
        }

        /** Represents a GetRoomGamesReq. */
        class GetRoomGamesReq implements IGetRoomGamesReq {

            /**
             * Constructs a new GetRoomGamesReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IGetRoomGamesReq);

            /** GetRoomGamesReq roomUuid. */
            public roomUuid: string;

            /**
             * Creates a new GetRoomGamesReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GetRoomGamesReq instance
             */
            public static create(properties?: simplegoactor.client.IGetRoomGamesReq): simplegoactor.client.GetRoomGamesReq;

            /**
             * Encodes the specified GetRoomGamesReq message. Does not implicitly {@link simplegoactor.client.GetRoomGamesReq.verify|verify} messages.
             * @param message GetRoomGamesReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IGetRoomGamesReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GetRoomGamesReq message, length delimited. Does not implicitly {@link simplegoactor.client.GetRoomGamesReq.verify|verify} messages.
             * @param message GetRoomGamesReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IGetRoomGamesReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GetRoomGamesReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GetRoomGamesReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.GetRoomGamesReq;

            /**
             * Decodes a GetRoomGamesReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GetRoomGamesReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.GetRoomGamesReq;

            /**
             * Verifies a GetRoomGamesReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GetRoomGamesReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GetRoomGamesReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.GetRoomGamesReq;

            /**
             * Creates a plain object from a GetRoomGamesReq message. Also converts values to other types if specified.
             * @param message GetRoomGamesReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.GetRoomGamesReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GetRoomGamesReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GetRoomGamesReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a GetRoomGamesResp. */
        interface IGetRoomGamesResp {

            /** GetRoomGamesResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** GetRoomGamesResp games */
            games?: (simplegoactor.client.IRoomGameSummary[]|null);
        }

        /** Represents a GetRoomGamesResp. */
        class GetRoomGamesResp implements IGetRoomGamesResp {

            /**
             * Constructs a new GetRoomGamesResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IGetRoomGamesResp);

            /** GetRoomGamesResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** GetRoomGamesResp games. */
            public games: simplegoactor.client.IRoomGameSummary[];

            /**
             * Creates a new GetRoomGamesResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GetRoomGamesResp instance
             */
            public static create(properties?: simplegoactor.client.IGetRoomGamesResp): simplegoactor.client.GetRoomGamesResp;

            /**
             * Encodes the specified GetRoomGamesResp message. Does not implicitly {@link simplegoactor.client.GetRoomGamesResp.verify|verify} messages.
             * @param message GetRoomGamesResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IGetRoomGamesResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GetRoomGamesResp message, length delimited. Does not implicitly {@link simplegoactor.client.GetRoomGamesResp.verify|verify} messages.
             * @param message GetRoomGamesResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IGetRoomGamesResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GetRoomGamesResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GetRoomGamesResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.GetRoomGamesResp;

            /**
             * Decodes a GetRoomGamesResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GetRoomGamesResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.GetRoomGamesResp;

            /**
             * Verifies a GetRoomGamesResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GetRoomGamesResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GetRoomGamesResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.GetRoomGamesResp;

            /**
             * Creates a plain object from a GetRoomGamesResp message. Also converts values to other types if specified.
             * @param message GetRoomGamesResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.GetRoomGamesResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GetRoomGamesResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GetRoomGamesResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a GetGameReplayReq. */
        interface IGetGameReplayReq {

            /** GetGameReplayReq roomUuid */
            roomUuid?: (string|null);

            /** GetGameReplayReq gameIndex */
            gameIndex?: (number|null);
        }

        /** Represents a GetGameReplayReq. */
        class GetGameReplayReq implements IGetGameReplayReq {

            /**
             * Constructs a new GetGameReplayReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IGetGameReplayReq);

            /** GetGameReplayReq roomUuid. */
            public roomUuid: string;

            /** GetGameReplayReq gameIndex. */
            public gameIndex: number;

            /**
             * Creates a new GetGameReplayReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GetGameReplayReq instance
             */
            public static create(properties?: simplegoactor.client.IGetGameReplayReq): simplegoactor.client.GetGameReplayReq;

            /**
             * Encodes the specified GetGameReplayReq message. Does not implicitly {@link simplegoactor.client.GetGameReplayReq.verify|verify} messages.
             * @param message GetGameReplayReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IGetGameReplayReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GetGameReplayReq message, length delimited. Does not implicitly {@link simplegoactor.client.GetGameReplayReq.verify|verify} messages.
             * @param message GetGameReplayReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IGetGameReplayReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GetGameReplayReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GetGameReplayReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.GetGameReplayReq;

            /**
             * Decodes a GetGameReplayReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GetGameReplayReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.GetGameReplayReq;

            /**
             * Verifies a GetGameReplayReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GetGameReplayReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GetGameReplayReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.GetGameReplayReq;

            /**
             * Creates a plain object from a GetGameReplayReq message. Also converts values to other types if specified.
             * @param message GetGameReplayReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.GetGameReplayReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GetGameReplayReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GetGameReplayReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a GetGameReplayResp. */
        interface IGetGameReplayResp {

            /** GetGameReplayResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** GetGameReplayResp detail */
            detail?: (simplegoactor.client.IGameReplayDetail|null);
        }

        /** Represents a GetGameReplayResp. */
        class GetGameReplayResp implements IGetGameReplayResp {

            /**
             * Constructs a new GetGameReplayResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IGetGameReplayResp);

            /** GetGameReplayResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** GetGameReplayResp detail. */
            public detail?: (simplegoactor.client.IGameReplayDetail|null);

            /**
             * Creates a new GetGameReplayResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GetGameReplayResp instance
             */
            public static create(properties?: simplegoactor.client.IGetGameReplayResp): simplegoactor.client.GetGameReplayResp;

            /**
             * Encodes the specified GetGameReplayResp message. Does not implicitly {@link simplegoactor.client.GetGameReplayResp.verify|verify} messages.
             * @param message GetGameReplayResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IGetGameReplayResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GetGameReplayResp message, length delimited. Does not implicitly {@link simplegoactor.client.GetGameReplayResp.verify|verify} messages.
             * @param message GetGameReplayResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IGetGameReplayResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GetGameReplayResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GetGameReplayResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.GetGameReplayResp;

            /**
             * Decodes a GetGameReplayResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GetGameReplayResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.GetGameReplayResp;

            /**
             * Verifies a GetGameReplayResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GetGameReplayResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GetGameReplayResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.GetGameReplayResp;

            /**
             * Creates a plain object from a GetGameReplayResp message. Also converts values to other types if specified.
             * @param message GetGameReplayResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.GetGameReplayResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GetGameReplayResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GetGameReplayResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a PlayerCurrencyPush. */
        interface IPlayerCurrencyPush {

            /** PlayerCurrencyPush coins */
            coins?: (number|Long|null);

            /** PlayerCurrencyPush beans */
            beans?: (number|Long|null);

            /** PlayerCurrencyPush speakers */
            speakers?: (number|null);

            /** PlayerCurrencyPush coinsDelta */
            coinsDelta?: (number|Long|null);

            /** PlayerCurrencyPush beansDelta */
            beansDelta?: (number|Long|null);

            /** PlayerCurrencyPush speakersDelta */
            speakersDelta?: (number|null);

            /** PlayerCurrencyPush reason */
            reason?: (string|null);
        }

        /** Represents a PlayerCurrencyPush. */
        class PlayerCurrencyPush implements IPlayerCurrencyPush {

            /**
             * Constructs a new PlayerCurrencyPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IPlayerCurrencyPush);

            /** PlayerCurrencyPush coins. */
            public coins: (number|Long);

            /** PlayerCurrencyPush beans. */
            public beans: (number|Long);

            /** PlayerCurrencyPush speakers. */
            public speakers: number;

            /** PlayerCurrencyPush coinsDelta. */
            public coinsDelta: (number|Long);

            /** PlayerCurrencyPush beansDelta. */
            public beansDelta: (number|Long);

            /** PlayerCurrencyPush speakersDelta. */
            public speakersDelta: number;

            /** PlayerCurrencyPush reason. */
            public reason: string;

            /**
             * Creates a new PlayerCurrencyPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns PlayerCurrencyPush instance
             */
            public static create(properties?: simplegoactor.client.IPlayerCurrencyPush): simplegoactor.client.PlayerCurrencyPush;

            /**
             * Encodes the specified PlayerCurrencyPush message. Does not implicitly {@link simplegoactor.client.PlayerCurrencyPush.verify|verify} messages.
             * @param message PlayerCurrencyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IPlayerCurrencyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified PlayerCurrencyPush message, length delimited. Does not implicitly {@link simplegoactor.client.PlayerCurrencyPush.verify|verify} messages.
             * @param message PlayerCurrencyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IPlayerCurrencyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a PlayerCurrencyPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns PlayerCurrencyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.PlayerCurrencyPush;

            /**
             * Decodes a PlayerCurrencyPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns PlayerCurrencyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.PlayerCurrencyPush;

            /**
             * Verifies a PlayerCurrencyPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a PlayerCurrencyPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns PlayerCurrencyPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.PlayerCurrencyPush;

            /**
             * Creates a plain object from a PlayerCurrencyPush message. Also converts values to other types if specified.
             * @param message PlayerCurrencyPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.PlayerCurrencyPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this PlayerCurrencyPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for PlayerCurrencyPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a DailyReliefPush. */
        interface IDailyReliefPush {

            /** DailyReliefPush todayCount */
            todayCount?: (number|null);

            /** DailyReliefPush maxCount */
            maxCount?: (number|null);

            /** DailyReliefPush grantCoins */
            grantCoins?: (number|Long|null);

            /** DailyReliefPush newCoins */
            newCoins?: (number|Long|null);
        }

        /** Represents a DailyReliefPush. */
        class DailyReliefPush implements IDailyReliefPush {

            /**
             * Constructs a new DailyReliefPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IDailyReliefPush);

            /** DailyReliefPush todayCount. */
            public todayCount: number;

            /** DailyReliefPush maxCount. */
            public maxCount: number;

            /** DailyReliefPush grantCoins. */
            public grantCoins: (number|Long);

            /** DailyReliefPush newCoins. */
            public newCoins: (number|Long);

            /**
             * Creates a new DailyReliefPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns DailyReliefPush instance
             */
            public static create(properties?: simplegoactor.client.IDailyReliefPush): simplegoactor.client.DailyReliefPush;

            /**
             * Encodes the specified DailyReliefPush message. Does not implicitly {@link simplegoactor.client.DailyReliefPush.verify|verify} messages.
             * @param message DailyReliefPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IDailyReliefPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified DailyReliefPush message, length delimited. Does not implicitly {@link simplegoactor.client.DailyReliefPush.verify|verify} messages.
             * @param message DailyReliefPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IDailyReliefPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a DailyReliefPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns DailyReliefPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.DailyReliefPush;

            /**
             * Decodes a DailyReliefPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns DailyReliefPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.DailyReliefPush;

            /**
             * Verifies a DailyReliefPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a DailyReliefPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns DailyReliefPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.DailyReliefPush;

            /**
             * Creates a plain object from a DailyReliefPush message. Also converts values to other types if specified.
             * @param message DailyReliefPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.DailyReliefPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this DailyReliefPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for DailyReliefPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of an AreaHallListPush. */
        interface IAreaHallListPush {

            /** AreaHallListPush areas */
            areas?: (simplegoactor.client.IAreaHallInfo[]|null);
        }

        /** Represents an AreaHallListPush. */
        class AreaHallListPush implements IAreaHallListPush {

            /**
             * Constructs a new AreaHallListPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IAreaHallListPush);

            /** AreaHallListPush areas. */
            public areas: simplegoactor.client.IAreaHallInfo[];

            /**
             * Creates a new AreaHallListPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns AreaHallListPush instance
             */
            public static create(properties?: simplegoactor.client.IAreaHallListPush): simplegoactor.client.AreaHallListPush;

            /**
             * Encodes the specified AreaHallListPush message. Does not implicitly {@link simplegoactor.client.AreaHallListPush.verify|verify} messages.
             * @param message AreaHallListPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IAreaHallListPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified AreaHallListPush message, length delimited. Does not implicitly {@link simplegoactor.client.AreaHallListPush.verify|verify} messages.
             * @param message AreaHallListPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IAreaHallListPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes an AreaHallListPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns AreaHallListPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.AreaHallListPush;

            /**
             * Decodes an AreaHallListPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns AreaHallListPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.AreaHallListPush;

            /**
             * Verifies an AreaHallListPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates an AreaHallListPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns AreaHallListPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.AreaHallListPush;

            /**
             * Creates a plain object from an AreaHallListPush message. Also converts values to other types if specified.
             * @param message AreaHallListPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.AreaHallListPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this AreaHallListPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for AreaHallListPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a CustomRoomListPush. */
        interface ICustomRoomListPush {

            /** CustomRoomListPush customRoomPage */
            customRoomPage?: (simplegoactor.client.ICustomRoomPageData|null);
        }

        /** Represents a CustomRoomListPush. */
        class CustomRoomListPush implements ICustomRoomListPush {

            /**
             * Constructs a new CustomRoomListPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.ICustomRoomListPush);

            /** CustomRoomListPush customRoomPage. */
            public customRoomPage?: (simplegoactor.client.ICustomRoomPageData|null);

            /**
             * Creates a new CustomRoomListPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns CustomRoomListPush instance
             */
            public static create(properties?: simplegoactor.client.ICustomRoomListPush): simplegoactor.client.CustomRoomListPush;

            /**
             * Encodes the specified CustomRoomListPush message. Does not implicitly {@link simplegoactor.client.CustomRoomListPush.verify|verify} messages.
             * @param message CustomRoomListPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.ICustomRoomListPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified CustomRoomListPush message, length delimited. Does not implicitly {@link simplegoactor.client.CustomRoomListPush.verify|verify} messages.
             * @param message CustomRoomListPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.ICustomRoomListPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a CustomRoomListPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns CustomRoomListPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.CustomRoomListPush;

            /**
             * Decodes a CustomRoomListPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns CustomRoomListPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.CustomRoomListPush;

            /**
             * Verifies a CustomRoomListPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a CustomRoomListPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns CustomRoomListPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.CustomRoomListPush;

            /**
             * Creates a plain object from a CustomRoomListPush message. Also converts values to other types if specified.
             * @param message CustomRoomListPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.CustomRoomListPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this CustomRoomListPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for CustomRoomListPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a MatchRoomAssignedPush. */
        interface IMatchRoomAssignedPush {

            /** MatchRoomAssignedPush areaId */
            areaId?: (number|null);

            /** MatchRoomAssignedPush room */
            room?: (simplegoactor.client.IRoomSnapshot|null);
        }

        /** Represents a MatchRoomAssignedPush. */
        class MatchRoomAssignedPush implements IMatchRoomAssignedPush {

            /**
             * Constructs a new MatchRoomAssignedPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IMatchRoomAssignedPush);

            /** MatchRoomAssignedPush areaId. */
            public areaId: number;

            /** MatchRoomAssignedPush room. */
            public room?: (simplegoactor.client.IRoomSnapshot|null);

            /**
             * Creates a new MatchRoomAssignedPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns MatchRoomAssignedPush instance
             */
            public static create(properties?: simplegoactor.client.IMatchRoomAssignedPush): simplegoactor.client.MatchRoomAssignedPush;

            /**
             * Encodes the specified MatchRoomAssignedPush message. Does not implicitly {@link simplegoactor.client.MatchRoomAssignedPush.verify|verify} messages.
             * @param message MatchRoomAssignedPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IMatchRoomAssignedPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified MatchRoomAssignedPush message, length delimited. Does not implicitly {@link simplegoactor.client.MatchRoomAssignedPush.verify|verify} messages.
             * @param message MatchRoomAssignedPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IMatchRoomAssignedPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a MatchRoomAssignedPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns MatchRoomAssignedPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.MatchRoomAssignedPush;

            /**
             * Decodes a MatchRoomAssignedPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns MatchRoomAssignedPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.MatchRoomAssignedPush;

            /**
             * Verifies a MatchRoomAssignedPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a MatchRoomAssignedPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns MatchRoomAssignedPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.MatchRoomAssignedPush;

            /**
             * Creates a plain object from a MatchRoomAssignedPush message. Also converts values to other types if specified.
             * @param message MatchRoomAssignedPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.MatchRoomAssignedPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this MatchRoomAssignedPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for MatchRoomAssignedPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a CustomRoomPageData. */
        interface ICustomRoomPageData {

            /** CustomRoomPageData curPage */
            curPage?: (number|null);

            /** CustomRoomPageData maxPage */
            maxPage?: (number|null);

            /** CustomRoomPageData totalRooms */
            totalRooms?: (number|null);

            /** CustomRoomPageData rooms */
            rooms?: (simplegoactor.client.ICustomRoomBrief[]|null);
        }

        /** Represents a CustomRoomPageData. */
        class CustomRoomPageData implements ICustomRoomPageData {

            /**
             * Constructs a new CustomRoomPageData.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.ICustomRoomPageData);

            /** CustomRoomPageData curPage. */
            public curPage: number;

            /** CustomRoomPageData maxPage. */
            public maxPage: number;

            /** CustomRoomPageData totalRooms. */
            public totalRooms: number;

            /** CustomRoomPageData rooms. */
            public rooms: simplegoactor.client.ICustomRoomBrief[];

            /**
             * Creates a new CustomRoomPageData instance using the specified properties.
             * @param [properties] Properties to set
             * @returns CustomRoomPageData instance
             */
            public static create(properties?: simplegoactor.client.ICustomRoomPageData): simplegoactor.client.CustomRoomPageData;

            /**
             * Encodes the specified CustomRoomPageData message. Does not implicitly {@link simplegoactor.client.CustomRoomPageData.verify|verify} messages.
             * @param message CustomRoomPageData message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.ICustomRoomPageData, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified CustomRoomPageData message, length delimited. Does not implicitly {@link simplegoactor.client.CustomRoomPageData.verify|verify} messages.
             * @param message CustomRoomPageData message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.ICustomRoomPageData, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a CustomRoomPageData message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns CustomRoomPageData
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.CustomRoomPageData;

            /**
             * Decodes a CustomRoomPageData message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns CustomRoomPageData
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.CustomRoomPageData;

            /**
             * Verifies a CustomRoomPageData message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a CustomRoomPageData message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns CustomRoomPageData
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.CustomRoomPageData;

            /**
             * Creates a plain object from a CustomRoomPageData message. Also converts values to other types if specified.
             * @param message CustomRoomPageData
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.CustomRoomPageData, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this CustomRoomPageData to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for CustomRoomPageData
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a MallGoodItem. */
        interface IMallGoodItem {

            /** MallGoodItem itemId */
            itemId?: (number|null);

            /** MallGoodItem itemName */
            itemName?: (string|null);

            /** MallGoodItem itemDetail */
            itemDetail?: (string|null);

            /** MallGoodItem priceBeans */
            priceBeans?: (number|Long|null);

            /** MallGoodItem gainCoins */
            gainCoins?: (number|Long|null);

            /** MallGoodItem bonusSpeakers */
            bonusSpeakers?: (number|null);

            /** MallGoodItem allowBatch */
            allowBatch?: (boolean|null);
        }

        /** Represents a MallGoodItem. */
        class MallGoodItem implements IMallGoodItem {

            /**
             * Constructs a new MallGoodItem.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IMallGoodItem);

            /** MallGoodItem itemId. */
            public itemId: number;

            /** MallGoodItem itemName. */
            public itemName: string;

            /** MallGoodItem itemDetail. */
            public itemDetail: string;

            /** MallGoodItem priceBeans. */
            public priceBeans: (number|Long);

            /** MallGoodItem gainCoins. */
            public gainCoins: (number|Long);

            /** MallGoodItem bonusSpeakers. */
            public bonusSpeakers: number;

            /** MallGoodItem allowBatch. */
            public allowBatch: boolean;

            /**
             * Creates a new MallGoodItem instance using the specified properties.
             * @param [properties] Properties to set
             * @returns MallGoodItem instance
             */
            public static create(properties?: simplegoactor.client.IMallGoodItem): simplegoactor.client.MallGoodItem;

            /**
             * Encodes the specified MallGoodItem message. Does not implicitly {@link simplegoactor.client.MallGoodItem.verify|verify} messages.
             * @param message MallGoodItem message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IMallGoodItem, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified MallGoodItem message, length delimited. Does not implicitly {@link simplegoactor.client.MallGoodItem.verify|verify} messages.
             * @param message MallGoodItem message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IMallGoodItem, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a MallGoodItem message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns MallGoodItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.MallGoodItem;

            /**
             * Decodes a MallGoodItem message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns MallGoodItem
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.MallGoodItem;

            /**
             * Verifies a MallGoodItem message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a MallGoodItem message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns MallGoodItem
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.MallGoodItem;

            /**
             * Creates a plain object from a MallGoodItem message. Also converts values to other types if specified.
             * @param message MallGoodItem
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.MallGoodItem, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this MallGoodItem to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for MallGoodItem
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomHistorySeat. */
        interface IRoomHistorySeat {

            /** RoomHistorySeat playerId */
            playerId?: (number|Long|null);

            /** RoomHistorySeat nickname */
            nickname?: (string|null);

            /** RoomHistorySeat deltaCoins */
            deltaCoins?: (number|Long|null);
        }

        /** Represents a RoomHistorySeat. */
        class RoomHistorySeat implements IRoomHistorySeat {

            /**
             * Constructs a new RoomHistorySeat.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomHistorySeat);

            /** RoomHistorySeat playerId. */
            public playerId: (number|Long);

            /** RoomHistorySeat nickname. */
            public nickname: string;

            /** RoomHistorySeat deltaCoins. */
            public deltaCoins: (number|Long);

            /**
             * Creates a new RoomHistorySeat instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomHistorySeat instance
             */
            public static create(properties?: simplegoactor.client.IRoomHistorySeat): simplegoactor.client.RoomHistorySeat;

            /**
             * Encodes the specified RoomHistorySeat message. Does not implicitly {@link simplegoactor.client.RoomHistorySeat.verify|verify} messages.
             * @param message RoomHistorySeat message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomHistorySeat, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomHistorySeat message, length delimited. Does not implicitly {@link simplegoactor.client.RoomHistorySeat.verify|verify} messages.
             * @param message RoomHistorySeat message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomHistorySeat, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomHistorySeat message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomHistorySeat
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomHistorySeat;

            /**
             * Decodes a RoomHistorySeat message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomHistorySeat
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomHistorySeat;

            /**
             * Verifies a RoomHistorySeat message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomHistorySeat message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomHistorySeat
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomHistorySeat;

            /**
             * Creates a plain object from a RoomHistorySeat message. Also converts values to other types if specified.
             * @param message RoomHistorySeat
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomHistorySeat, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomHistorySeat to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomHistorySeat
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomHistorySummary. */
        interface IRoomHistorySummary {

            /** RoomHistorySummary roomUuid */
            roomUuid?: (string|null);

            /** RoomHistorySummary roomId */
            roomId?: (string|null);

            /** RoomHistorySummary areaId */
            areaId?: (number|null);

            /** RoomHistorySummary baseMoney */
            baseMoney?: (number|Long|null);

            /** RoomHistorySummary totalGames */
            totalGames?: (number|null);

            /** RoomHistorySummary createTime */
            createTime?: (number|Long|null);

            /** RoomHistorySummary seats */
            seats?: (simplegoactor.client.IRoomHistorySeat[]|null);
        }

        /** Represents a RoomHistorySummary. */
        class RoomHistorySummary implements IRoomHistorySummary {

            /**
             * Constructs a new RoomHistorySummary.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomHistorySummary);

            /** RoomHistorySummary roomUuid. */
            public roomUuid: string;

            /** RoomHistorySummary roomId. */
            public roomId: string;

            /** RoomHistorySummary areaId. */
            public areaId: number;

            /** RoomHistorySummary baseMoney. */
            public baseMoney: (number|Long);

            /** RoomHistorySummary totalGames. */
            public totalGames: number;

            /** RoomHistorySummary createTime. */
            public createTime: (number|Long);

            /** RoomHistorySummary seats. */
            public seats: simplegoactor.client.IRoomHistorySeat[];

            /**
             * Creates a new RoomHistorySummary instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomHistorySummary instance
             */
            public static create(properties?: simplegoactor.client.IRoomHistorySummary): simplegoactor.client.RoomHistorySummary;

            /**
             * Encodes the specified RoomHistorySummary message. Does not implicitly {@link simplegoactor.client.RoomHistorySummary.verify|verify} messages.
             * @param message RoomHistorySummary message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomHistorySummary, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomHistorySummary message, length delimited. Does not implicitly {@link simplegoactor.client.RoomHistorySummary.verify|verify} messages.
             * @param message RoomHistorySummary message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomHistorySummary, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomHistorySummary message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomHistorySummary
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomHistorySummary;

            /**
             * Decodes a RoomHistorySummary message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomHistorySummary
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomHistorySummary;

            /**
             * Verifies a RoomHistorySummary message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomHistorySummary message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomHistorySummary
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomHistorySummary;

            /**
             * Creates a plain object from a RoomHistorySummary message. Also converts values to other types if specified.
             * @param message RoomHistorySummary
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomHistorySummary, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomHistorySummary to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomHistorySummary
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomGameSummary. */
        interface IRoomGameSummary {

            /** RoomGameSummary gameIndex */
            gameIndex?: (number|null);

            /** RoomGameSummary createTime */
            createTime?: (number|Long|null);

            /** RoomGameSummary isHuangZhuang */
            isHuangZhuang?: (boolean|null);

            /** RoomGameSummary winnerSeat */
            winnerSeat?: (number|null);

            /** RoomGameSummary deltaCoins */
            deltaCoins?: ((number|Long)[]|null);
        }

        /** Represents a RoomGameSummary. */
        class RoomGameSummary implements IRoomGameSummary {

            /**
             * Constructs a new RoomGameSummary.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomGameSummary);

            /** RoomGameSummary gameIndex. */
            public gameIndex: number;

            /** RoomGameSummary createTime. */
            public createTime: (number|Long);

            /** RoomGameSummary isHuangZhuang. */
            public isHuangZhuang: boolean;

            /** RoomGameSummary winnerSeat. */
            public winnerSeat: number;

            /** RoomGameSummary deltaCoins. */
            public deltaCoins: (number|Long)[];

            /**
             * Creates a new RoomGameSummary instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomGameSummary instance
             */
            public static create(properties?: simplegoactor.client.IRoomGameSummary): simplegoactor.client.RoomGameSummary;

            /**
             * Encodes the specified RoomGameSummary message. Does not implicitly {@link simplegoactor.client.RoomGameSummary.verify|verify} messages.
             * @param message RoomGameSummary message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomGameSummary, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomGameSummary message, length delimited. Does not implicitly {@link simplegoactor.client.RoomGameSummary.verify|verify} messages.
             * @param message RoomGameSummary message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomGameSummary, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomGameSummary message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomGameSummary
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomGameSummary;

            /**
             * Decodes a RoomGameSummary message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomGameSummary
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomGameSummary;

            /**
             * Verifies a RoomGameSummary message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomGameSummary message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomGameSummary
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomGameSummary;

            /**
             * Creates a plain object from a RoomGameSummary message. Also converts values to other types if specified.
             * @param message RoomGameSummary
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomGameSummary, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomGameSummary to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomGameSummary
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ReplaySeatHolds. */
        interface IReplaySeatHolds {

            /** ReplaySeatHolds holds */
            holds?: (number[]|null);
        }

        /** Represents a ReplaySeatHolds. */
        class ReplaySeatHolds implements IReplaySeatHolds {

            /**
             * Constructs a new ReplaySeatHolds.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IReplaySeatHolds);

            /** ReplaySeatHolds holds. */
            public holds: number[];

            /**
             * Creates a new ReplaySeatHolds instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ReplaySeatHolds instance
             */
            public static create(properties?: simplegoactor.client.IReplaySeatHolds): simplegoactor.client.ReplaySeatHolds;

            /**
             * Encodes the specified ReplaySeatHolds message. Does not implicitly {@link simplegoactor.client.ReplaySeatHolds.verify|verify} messages.
             * @param message ReplaySeatHolds message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IReplaySeatHolds, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ReplaySeatHolds message, length delimited. Does not implicitly {@link simplegoactor.client.ReplaySeatHolds.verify|verify} messages.
             * @param message ReplaySeatHolds message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IReplaySeatHolds, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ReplaySeatHolds message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ReplaySeatHolds
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.ReplaySeatHolds;

            /**
             * Decodes a ReplaySeatHolds message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ReplaySeatHolds
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.ReplaySeatHolds;

            /**
             * Verifies a ReplaySeatHolds message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ReplaySeatHolds message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ReplaySeatHolds
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.ReplaySeatHolds;

            /**
             * Creates a plain object from a ReplaySeatHolds message. Also converts values to other types if specified.
             * @param message ReplaySeatHolds
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.ReplaySeatHolds, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ReplaySeatHolds to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ReplaySeatHolds
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a ReplayBaseInfo. */
        interface IReplayBaseInfo {

            /** ReplayBaseInfo areaId */
            areaId?: (number|null);

            /** ReplayBaseInfo baseMoney */
            baseMoney?: (number|Long|null);

            /** ReplayBaseInfo bankerSeat */
            bankerSeat?: (number|null);

            /** ReplayBaseInfo dice1 */
            dice1?: (number[]|null);

            /** ReplayBaseInfo secondDiceSeat */
            secondDiceSeat?: (number|null);

            /** ReplayBaseInfo dice2 */
            dice2?: (number[]|null);

            /** ReplayBaseInfo fanTile */
            fanTile?: (number|null);

            /** ReplayBaseInfo hunTile */
            hunTile?: (number|null);

            /** ReplayBaseInfo seatHolds */
            seatHolds?: (simplegoactor.client.IReplaySeatHolds[]|null);
        }

        /** Represents a ReplayBaseInfo. */
        class ReplayBaseInfo implements IReplayBaseInfo {

            /**
             * Constructs a new ReplayBaseInfo.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IReplayBaseInfo);

            /** ReplayBaseInfo areaId. */
            public areaId: number;

            /** ReplayBaseInfo baseMoney. */
            public baseMoney: (number|Long);

            /** ReplayBaseInfo bankerSeat. */
            public bankerSeat: number;

            /** ReplayBaseInfo dice1. */
            public dice1: number[];

            /** ReplayBaseInfo secondDiceSeat. */
            public secondDiceSeat: number;

            /** ReplayBaseInfo dice2. */
            public dice2: number[];

            /** ReplayBaseInfo fanTile. */
            public fanTile: number;

            /** ReplayBaseInfo hunTile. */
            public hunTile: number;

            /** ReplayBaseInfo seatHolds. */
            public seatHolds: simplegoactor.client.IReplaySeatHolds[];

            /**
             * Creates a new ReplayBaseInfo instance using the specified properties.
             * @param [properties] Properties to set
             * @returns ReplayBaseInfo instance
             */
            public static create(properties?: simplegoactor.client.IReplayBaseInfo): simplegoactor.client.ReplayBaseInfo;

            /**
             * Encodes the specified ReplayBaseInfo message. Does not implicitly {@link simplegoactor.client.ReplayBaseInfo.verify|verify} messages.
             * @param message ReplayBaseInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IReplayBaseInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified ReplayBaseInfo message, length delimited. Does not implicitly {@link simplegoactor.client.ReplayBaseInfo.verify|verify} messages.
             * @param message ReplayBaseInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IReplayBaseInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a ReplayBaseInfo message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns ReplayBaseInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.ReplayBaseInfo;

            /**
             * Decodes a ReplayBaseInfo message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns ReplayBaseInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.ReplayBaseInfo;

            /**
             * Verifies a ReplayBaseInfo message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a ReplayBaseInfo message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns ReplayBaseInfo
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.ReplayBaseInfo;

            /**
             * Creates a plain object from a ReplayBaseInfo message. Also converts values to other types if specified.
             * @param message ReplayBaseInfo
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.ReplayBaseInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this ReplayBaseInfo to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for ReplayBaseInfo
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a GameReplayDetail. */
        interface IGameReplayDetail {

            /** GameReplayDetail roomUuid */
            roomUuid?: (string|null);

            /** GameReplayDetail gameIndex */
            gameIndex?: (number|null);

            /** GameReplayDetail baseInfo */
            baseInfo?: (simplegoactor.client.IReplayBaseInfo|null);

            /** GameReplayDetail actionRecords */
            actionRecords?: (number[]|null);
        }

        /** Represents a GameReplayDetail. */
        class GameReplayDetail implements IGameReplayDetail {

            /**
             * Constructs a new GameReplayDetail.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IGameReplayDetail);

            /** GameReplayDetail roomUuid. */
            public roomUuid: string;

            /** GameReplayDetail gameIndex. */
            public gameIndex: number;

            /** GameReplayDetail baseInfo. */
            public baseInfo?: (simplegoactor.client.IReplayBaseInfo|null);

            /** GameReplayDetail actionRecords. */
            public actionRecords: number[];

            /**
             * Creates a new GameReplayDetail instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GameReplayDetail instance
             */
            public static create(properties?: simplegoactor.client.IGameReplayDetail): simplegoactor.client.GameReplayDetail;

            /**
             * Encodes the specified GameReplayDetail message. Does not implicitly {@link simplegoactor.client.GameReplayDetail.verify|verify} messages.
             * @param message GameReplayDetail message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IGameReplayDetail, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GameReplayDetail message, length delimited. Does not implicitly {@link simplegoactor.client.GameReplayDetail.verify|verify} messages.
             * @param message GameReplayDetail message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IGameReplayDetail, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GameReplayDetail message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GameReplayDetail
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.GameReplayDetail;

            /**
             * Decodes a GameReplayDetail message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GameReplayDetail
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.GameReplayDetail;

            /**
             * Verifies a GameReplayDetail message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GameReplayDetail message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GameReplayDetail
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.GameReplayDetail;

            /**
             * Creates a plain object from a GameReplayDetail message. Also converts values to other types if specified.
             * @param message GameReplayDetail
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.GameReplayDetail, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GameReplayDetail to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GameReplayDetail
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomReadyReq. */
        interface IRoomReadyReq {

            /** RoomReadyReq ready */
            ready?: (boolean|null);
        }

        /** Represents a RoomReadyReq. */
        class RoomReadyReq implements IRoomReadyReq {

            /**
             * Constructs a new RoomReadyReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomReadyReq);

            /** RoomReadyReq ready. */
            public ready: boolean;

            /**
             * Creates a new RoomReadyReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomReadyReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomReadyReq): simplegoactor.client.RoomReadyReq;

            /**
             * Encodes the specified RoomReadyReq message. Does not implicitly {@link simplegoactor.client.RoomReadyReq.verify|verify} messages.
             * @param message RoomReadyReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomReadyReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomReadyReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomReadyReq.verify|verify} messages.
             * @param message RoomReadyReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomReadyReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomReadyReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomReadyReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomReadyReq;

            /**
             * Decodes a RoomReadyReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomReadyReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomReadyReq;

            /**
             * Verifies a RoomReadyReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomReadyReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomReadyReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomReadyReq;

            /**
             * Creates a plain object from a RoomReadyReq message. Also converts values to other types if specified.
             * @param message RoomReadyReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomReadyReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomReadyReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomReadyReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomReadyResp. */
        interface IRoomReadyResp {

            /** RoomReadyResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomReadyResp. */
        class RoomReadyResp implements IRoomReadyResp {

            /**
             * Constructs a new RoomReadyResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomReadyResp);

            /** RoomReadyResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomReadyResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomReadyResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomReadyResp): simplegoactor.client.RoomReadyResp;

            /**
             * Encodes the specified RoomReadyResp message. Does not implicitly {@link simplegoactor.client.RoomReadyResp.verify|verify} messages.
             * @param message RoomReadyResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomReadyResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomReadyResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomReadyResp.verify|verify} messages.
             * @param message RoomReadyResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomReadyResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomReadyResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomReadyResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomReadyResp;

            /**
             * Decodes a RoomReadyResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomReadyResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomReadyResp;

            /**
             * Verifies a RoomReadyResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomReadyResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomReadyResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomReadyResp;

            /**
             * Creates a plain object from a RoomReadyResp message. Also converts values to other types if specified.
             * @param message RoomReadyResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomReadyResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomReadyResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomReadyResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomRollDice1Req. */
        interface IRoomRollDice1Req {
        }

        /** Represents a RoomRollDice1Req. */
        class RoomRollDice1Req implements IRoomRollDice1Req {

            /**
             * Constructs a new RoomRollDice1Req.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomRollDice1Req);

            /**
             * Creates a new RoomRollDice1Req instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomRollDice1Req instance
             */
            public static create(properties?: simplegoactor.client.IRoomRollDice1Req): simplegoactor.client.RoomRollDice1Req;

            /**
             * Encodes the specified RoomRollDice1Req message. Does not implicitly {@link simplegoactor.client.RoomRollDice1Req.verify|verify} messages.
             * @param message RoomRollDice1Req message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomRollDice1Req, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomRollDice1Req message, length delimited. Does not implicitly {@link simplegoactor.client.RoomRollDice1Req.verify|verify} messages.
             * @param message RoomRollDice1Req message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomRollDice1Req, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomRollDice1Req message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomRollDice1Req
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomRollDice1Req;

            /**
             * Decodes a RoomRollDice1Req message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomRollDice1Req
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomRollDice1Req;

            /**
             * Verifies a RoomRollDice1Req message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomRollDice1Req message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomRollDice1Req
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomRollDice1Req;

            /**
             * Creates a plain object from a RoomRollDice1Req message. Also converts values to other types if specified.
             * @param message RoomRollDice1Req
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomRollDice1Req, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomRollDice1Req to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomRollDice1Req
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomRollDice1Resp. */
        interface IRoomRollDice1Resp {

            /** RoomRollDice1Resp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomRollDice1Resp. */
        class RoomRollDice1Resp implements IRoomRollDice1Resp {

            /**
             * Constructs a new RoomRollDice1Resp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomRollDice1Resp);

            /** RoomRollDice1Resp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomRollDice1Resp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomRollDice1Resp instance
             */
            public static create(properties?: simplegoactor.client.IRoomRollDice1Resp): simplegoactor.client.RoomRollDice1Resp;

            /**
             * Encodes the specified RoomRollDice1Resp message. Does not implicitly {@link simplegoactor.client.RoomRollDice1Resp.verify|verify} messages.
             * @param message RoomRollDice1Resp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomRollDice1Resp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomRollDice1Resp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomRollDice1Resp.verify|verify} messages.
             * @param message RoomRollDice1Resp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomRollDice1Resp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomRollDice1Resp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomRollDice1Resp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomRollDice1Resp;

            /**
             * Decodes a RoomRollDice1Resp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomRollDice1Resp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomRollDice1Resp;

            /**
             * Verifies a RoomRollDice1Resp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomRollDice1Resp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomRollDice1Resp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomRollDice1Resp;

            /**
             * Creates a plain object from a RoomRollDice1Resp message. Also converts values to other types if specified.
             * @param message RoomRollDice1Resp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomRollDice1Resp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomRollDice1Resp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomRollDice1Resp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomRollDice2Req. */
        interface IRoomRollDice2Req {
        }

        /** Represents a RoomRollDice2Req. */
        class RoomRollDice2Req implements IRoomRollDice2Req {

            /**
             * Constructs a new RoomRollDice2Req.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomRollDice2Req);

            /**
             * Creates a new RoomRollDice2Req instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomRollDice2Req instance
             */
            public static create(properties?: simplegoactor.client.IRoomRollDice2Req): simplegoactor.client.RoomRollDice2Req;

            /**
             * Encodes the specified RoomRollDice2Req message. Does not implicitly {@link simplegoactor.client.RoomRollDice2Req.verify|verify} messages.
             * @param message RoomRollDice2Req message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomRollDice2Req, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomRollDice2Req message, length delimited. Does not implicitly {@link simplegoactor.client.RoomRollDice2Req.verify|verify} messages.
             * @param message RoomRollDice2Req message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomRollDice2Req, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomRollDice2Req message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomRollDice2Req
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomRollDice2Req;

            /**
             * Decodes a RoomRollDice2Req message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomRollDice2Req
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomRollDice2Req;

            /**
             * Verifies a RoomRollDice2Req message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomRollDice2Req message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomRollDice2Req
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomRollDice2Req;

            /**
             * Creates a plain object from a RoomRollDice2Req message. Also converts values to other types if specified.
             * @param message RoomRollDice2Req
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomRollDice2Req, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomRollDice2Req to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomRollDice2Req
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomRollDice2Resp. */
        interface IRoomRollDice2Resp {

            /** RoomRollDice2Resp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomRollDice2Resp. */
        class RoomRollDice2Resp implements IRoomRollDice2Resp {

            /**
             * Constructs a new RoomRollDice2Resp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomRollDice2Resp);

            /** RoomRollDice2Resp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomRollDice2Resp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomRollDice2Resp instance
             */
            public static create(properties?: simplegoactor.client.IRoomRollDice2Resp): simplegoactor.client.RoomRollDice2Resp;

            /**
             * Encodes the specified RoomRollDice2Resp message. Does not implicitly {@link simplegoactor.client.RoomRollDice2Resp.verify|verify} messages.
             * @param message RoomRollDice2Resp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomRollDice2Resp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomRollDice2Resp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomRollDice2Resp.verify|verify} messages.
             * @param message RoomRollDice2Resp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomRollDice2Resp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomRollDice2Resp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomRollDice2Resp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomRollDice2Resp;

            /**
             * Decodes a RoomRollDice2Resp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomRollDice2Resp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomRollDice2Resp;

            /**
             * Verifies a RoomRollDice2Resp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomRollDice2Resp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomRollDice2Resp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomRollDice2Resp;

            /**
             * Creates a plain object from a RoomRollDice2Resp message. Also converts values to other types if specified.
             * @param message RoomRollDice2Resp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomRollDice2Resp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomRollDice2Resp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomRollDice2Resp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomChuPaiReq. */
        interface IRoomChuPaiReq {

            /** RoomChuPaiReq tile */
            tile?: (number|null);
        }

        /** Represents a RoomChuPaiReq. */
        class RoomChuPaiReq implements IRoomChuPaiReq {

            /**
             * Constructs a new RoomChuPaiReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomChuPaiReq);

            /** RoomChuPaiReq tile. */
            public tile: number;

            /**
             * Creates a new RoomChuPaiReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomChuPaiReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomChuPaiReq): simplegoactor.client.RoomChuPaiReq;

            /**
             * Encodes the specified RoomChuPaiReq message. Does not implicitly {@link simplegoactor.client.RoomChuPaiReq.verify|verify} messages.
             * @param message RoomChuPaiReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomChuPaiReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomChuPaiReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomChuPaiReq.verify|verify} messages.
             * @param message RoomChuPaiReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomChuPaiReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomChuPaiReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomChuPaiReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomChuPaiReq;

            /**
             * Decodes a RoomChuPaiReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomChuPaiReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomChuPaiReq;

            /**
             * Verifies a RoomChuPaiReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomChuPaiReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomChuPaiReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomChuPaiReq;

            /**
             * Creates a plain object from a RoomChuPaiReq message. Also converts values to other types if specified.
             * @param message RoomChuPaiReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomChuPaiReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomChuPaiReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomChuPaiReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomChuPaiResp. */
        interface IRoomChuPaiResp {

            /** RoomChuPaiResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomChuPaiResp. */
        class RoomChuPaiResp implements IRoomChuPaiResp {

            /**
             * Constructs a new RoomChuPaiResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomChuPaiResp);

            /** RoomChuPaiResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomChuPaiResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomChuPaiResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomChuPaiResp): simplegoactor.client.RoomChuPaiResp;

            /**
             * Encodes the specified RoomChuPaiResp message. Does not implicitly {@link simplegoactor.client.RoomChuPaiResp.verify|verify} messages.
             * @param message RoomChuPaiResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomChuPaiResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomChuPaiResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomChuPaiResp.verify|verify} messages.
             * @param message RoomChuPaiResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomChuPaiResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomChuPaiResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomChuPaiResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomChuPaiResp;

            /**
             * Decodes a RoomChuPaiResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomChuPaiResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomChuPaiResp;

            /**
             * Verifies a RoomChuPaiResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomChuPaiResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomChuPaiResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomChuPaiResp;

            /**
             * Creates a plain object from a RoomChuPaiResp message. Also converts values to other types if specified.
             * @param message RoomChuPaiResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomChuPaiResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomChuPaiResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomChuPaiResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomPengReq. */
        interface IRoomPengReq {
        }

        /** Represents a RoomPengReq. */
        class RoomPengReq implements IRoomPengReq {

            /**
             * Constructs a new RoomPengReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomPengReq);

            /**
             * Creates a new RoomPengReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomPengReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomPengReq): simplegoactor.client.RoomPengReq;

            /**
             * Encodes the specified RoomPengReq message. Does not implicitly {@link simplegoactor.client.RoomPengReq.verify|verify} messages.
             * @param message RoomPengReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomPengReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomPengReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomPengReq.verify|verify} messages.
             * @param message RoomPengReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomPengReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomPengReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomPengReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomPengReq;

            /**
             * Decodes a RoomPengReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomPengReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomPengReq;

            /**
             * Verifies a RoomPengReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomPengReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomPengReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomPengReq;

            /**
             * Creates a plain object from a RoomPengReq message. Also converts values to other types if specified.
             * @param message RoomPengReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomPengReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomPengReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomPengReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomPengResp. */
        interface IRoomPengResp {

            /** RoomPengResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomPengResp. */
        class RoomPengResp implements IRoomPengResp {

            /**
             * Constructs a new RoomPengResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomPengResp);

            /** RoomPengResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomPengResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomPengResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomPengResp): simplegoactor.client.RoomPengResp;

            /**
             * Encodes the specified RoomPengResp message. Does not implicitly {@link simplegoactor.client.RoomPengResp.verify|verify} messages.
             * @param message RoomPengResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomPengResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomPengResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomPengResp.verify|verify} messages.
             * @param message RoomPengResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomPengResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomPengResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomPengResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomPengResp;

            /**
             * Decodes a RoomPengResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomPengResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomPengResp;

            /**
             * Verifies a RoomPengResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomPengResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomPengResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomPengResp;

            /**
             * Creates a plain object from a RoomPengResp message. Also converts values to other types if specified.
             * @param message RoomPengResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomPengResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomPengResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomPengResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomGangReq. */
        interface IRoomGangReq {

            /** RoomGangReq tile */
            tile?: (number|null);
        }

        /** Represents a RoomGangReq. */
        class RoomGangReq implements IRoomGangReq {

            /**
             * Constructs a new RoomGangReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomGangReq);

            /** RoomGangReq tile. */
            public tile: number;

            /**
             * Creates a new RoomGangReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomGangReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomGangReq): simplegoactor.client.RoomGangReq;

            /**
             * Encodes the specified RoomGangReq message. Does not implicitly {@link simplegoactor.client.RoomGangReq.verify|verify} messages.
             * @param message RoomGangReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomGangReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomGangReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomGangReq.verify|verify} messages.
             * @param message RoomGangReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomGangReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomGangReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomGangReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomGangReq;

            /**
             * Decodes a RoomGangReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomGangReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomGangReq;

            /**
             * Verifies a RoomGangReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomGangReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomGangReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomGangReq;

            /**
             * Creates a plain object from a RoomGangReq message. Also converts values to other types if specified.
             * @param message RoomGangReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomGangReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomGangReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomGangReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomGangResp. */
        interface IRoomGangResp {

            /** RoomGangResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomGangResp. */
        class RoomGangResp implements IRoomGangResp {

            /**
             * Constructs a new RoomGangResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomGangResp);

            /** RoomGangResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomGangResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomGangResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomGangResp): simplegoactor.client.RoomGangResp;

            /**
             * Encodes the specified RoomGangResp message. Does not implicitly {@link simplegoactor.client.RoomGangResp.verify|verify} messages.
             * @param message RoomGangResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomGangResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomGangResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomGangResp.verify|verify} messages.
             * @param message RoomGangResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomGangResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomGangResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomGangResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomGangResp;

            /**
             * Decodes a RoomGangResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomGangResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomGangResp;

            /**
             * Verifies a RoomGangResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomGangResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomGangResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomGangResp;

            /**
             * Creates a plain object from a RoomGangResp message. Also converts values to other types if specified.
             * @param message RoomGangResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomGangResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomGangResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomGangResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomHuReq. */
        interface IRoomHuReq {
        }

        /** Represents a RoomHuReq. */
        class RoomHuReq implements IRoomHuReq {

            /**
             * Constructs a new RoomHuReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomHuReq);

            /**
             * Creates a new RoomHuReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomHuReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomHuReq): simplegoactor.client.RoomHuReq;

            /**
             * Encodes the specified RoomHuReq message. Does not implicitly {@link simplegoactor.client.RoomHuReq.verify|verify} messages.
             * @param message RoomHuReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomHuReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomHuReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomHuReq.verify|verify} messages.
             * @param message RoomHuReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomHuReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomHuReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomHuReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomHuReq;

            /**
             * Decodes a RoomHuReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomHuReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomHuReq;

            /**
             * Verifies a RoomHuReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomHuReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomHuReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomHuReq;

            /**
             * Creates a plain object from a RoomHuReq message. Also converts values to other types if specified.
             * @param message RoomHuReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomHuReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomHuReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomHuReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomHuResp. */
        interface IRoomHuResp {

            /** RoomHuResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomHuResp. */
        class RoomHuResp implements IRoomHuResp {

            /**
             * Constructs a new RoomHuResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomHuResp);

            /** RoomHuResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomHuResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomHuResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomHuResp): simplegoactor.client.RoomHuResp;

            /**
             * Encodes the specified RoomHuResp message. Does not implicitly {@link simplegoactor.client.RoomHuResp.verify|verify} messages.
             * @param message RoomHuResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomHuResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomHuResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomHuResp.verify|verify} messages.
             * @param message RoomHuResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomHuResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomHuResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomHuResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomHuResp;

            /**
             * Decodes a RoomHuResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomHuResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomHuResp;

            /**
             * Verifies a RoomHuResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomHuResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomHuResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomHuResp;

            /**
             * Creates a plain object from a RoomHuResp message. Also converts values to other types if specified.
             * @param message RoomHuResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomHuResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomHuResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomHuResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomGuoReq. */
        interface IRoomGuoReq {
        }

        /** Represents a RoomGuoReq. */
        class RoomGuoReq implements IRoomGuoReq {

            /**
             * Constructs a new RoomGuoReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomGuoReq);

            /**
             * Creates a new RoomGuoReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomGuoReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomGuoReq): simplegoactor.client.RoomGuoReq;

            /**
             * Encodes the specified RoomGuoReq message. Does not implicitly {@link simplegoactor.client.RoomGuoReq.verify|verify} messages.
             * @param message RoomGuoReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomGuoReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomGuoReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomGuoReq.verify|verify} messages.
             * @param message RoomGuoReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomGuoReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomGuoReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomGuoReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomGuoReq;

            /**
             * Decodes a RoomGuoReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomGuoReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomGuoReq;

            /**
             * Verifies a RoomGuoReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomGuoReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomGuoReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomGuoReq;

            /**
             * Creates a plain object from a RoomGuoReq message. Also converts values to other types if specified.
             * @param message RoomGuoReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomGuoReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomGuoReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomGuoReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomGuoResp. */
        interface IRoomGuoResp {

            /** RoomGuoResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomGuoResp. */
        class RoomGuoResp implements IRoomGuoResp {

            /**
             * Constructs a new RoomGuoResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomGuoResp);

            /** RoomGuoResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomGuoResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomGuoResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomGuoResp): simplegoactor.client.RoomGuoResp;

            /**
             * Encodes the specified RoomGuoResp message. Does not implicitly {@link simplegoactor.client.RoomGuoResp.verify|verify} messages.
             * @param message RoomGuoResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomGuoResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomGuoResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomGuoResp.verify|verify} messages.
             * @param message RoomGuoResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomGuoResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomGuoResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomGuoResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomGuoResp;

            /**
             * Decodes a RoomGuoResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomGuoResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomGuoResp;

            /**
             * Verifies a RoomGuoResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomGuoResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomGuoResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomGuoResp;

            /**
             * Creates a plain object from a RoomGuoResp message. Also converts values to other types if specified.
             * @param message RoomGuoResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomGuoResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomGuoResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomGuoResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomLeaveReq. */
        interface IRoomLeaveReq {
        }

        /** Represents a RoomLeaveReq. */
        class RoomLeaveReq implements IRoomLeaveReq {

            /**
             * Constructs a new RoomLeaveReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomLeaveReq);

            /**
             * Creates a new RoomLeaveReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomLeaveReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomLeaveReq): simplegoactor.client.RoomLeaveReq;

            /**
             * Encodes the specified RoomLeaveReq message. Does not implicitly {@link simplegoactor.client.RoomLeaveReq.verify|verify} messages.
             * @param message RoomLeaveReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomLeaveReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomLeaveReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomLeaveReq.verify|verify} messages.
             * @param message RoomLeaveReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomLeaveReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomLeaveReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomLeaveReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomLeaveReq;

            /**
             * Decodes a RoomLeaveReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomLeaveReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomLeaveReq;

            /**
             * Verifies a RoomLeaveReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomLeaveReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomLeaveReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomLeaveReq;

            /**
             * Creates a plain object from a RoomLeaveReq message. Also converts values to other types if specified.
             * @param message RoomLeaveReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomLeaveReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomLeaveReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomLeaveReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomLeaveResp. */
        interface IRoomLeaveResp {

            /** RoomLeaveResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomLeaveResp. */
        class RoomLeaveResp implements IRoomLeaveResp {

            /**
             * Constructs a new RoomLeaveResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomLeaveResp);

            /** RoomLeaveResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomLeaveResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomLeaveResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomLeaveResp): simplegoactor.client.RoomLeaveResp;

            /**
             * Encodes the specified RoomLeaveResp message. Does not implicitly {@link simplegoactor.client.RoomLeaveResp.verify|verify} messages.
             * @param message RoomLeaveResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomLeaveResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomLeaveResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomLeaveResp.verify|verify} messages.
             * @param message RoomLeaveResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomLeaveResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomLeaveResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomLeaveResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomLeaveResp;

            /**
             * Decodes a RoomLeaveResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomLeaveResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomLeaveResp;

            /**
             * Verifies a RoomLeaveResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomLeaveResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomLeaveResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomLeaveResp;

            /**
             * Creates a plain object from a RoomLeaveResp message. Also converts values to other types if specified.
             * @param message RoomLeaveResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomLeaveResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomLeaveResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomLeaveResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomTrusteeReq. */
        interface IRoomTrusteeReq {

            /** RoomTrusteeReq enable */
            enable?: (boolean|null);
        }

        /** Represents a RoomTrusteeReq. */
        class RoomTrusteeReq implements IRoomTrusteeReq {

            /**
             * Constructs a new RoomTrusteeReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomTrusteeReq);

            /** RoomTrusteeReq enable. */
            public enable: boolean;

            /**
             * Creates a new RoomTrusteeReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomTrusteeReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomTrusteeReq): simplegoactor.client.RoomTrusteeReq;

            /**
             * Encodes the specified RoomTrusteeReq message. Does not implicitly {@link simplegoactor.client.RoomTrusteeReq.verify|verify} messages.
             * @param message RoomTrusteeReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomTrusteeReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomTrusteeReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomTrusteeReq.verify|verify} messages.
             * @param message RoomTrusteeReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomTrusteeReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomTrusteeReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomTrusteeReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomTrusteeReq;

            /**
             * Decodes a RoomTrusteeReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomTrusteeReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomTrusteeReq;

            /**
             * Verifies a RoomTrusteeReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomTrusteeReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomTrusteeReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomTrusteeReq;

            /**
             * Creates a plain object from a RoomTrusteeReq message. Also converts values to other types if specified.
             * @param message RoomTrusteeReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomTrusteeReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomTrusteeReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomTrusteeReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomTrusteeResp. */
        interface IRoomTrusteeResp {

            /** RoomTrusteeResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomTrusteeResp. */
        class RoomTrusteeResp implements IRoomTrusteeResp {

            /**
             * Constructs a new RoomTrusteeResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomTrusteeResp);

            /** RoomTrusteeResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomTrusteeResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomTrusteeResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomTrusteeResp): simplegoactor.client.RoomTrusteeResp;

            /**
             * Encodes the specified RoomTrusteeResp message. Does not implicitly {@link simplegoactor.client.RoomTrusteeResp.verify|verify} messages.
             * @param message RoomTrusteeResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomTrusteeResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomTrusteeResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomTrusteeResp.verify|verify} messages.
             * @param message RoomTrusteeResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomTrusteeResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomTrusteeResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomTrusteeResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomTrusteeResp;

            /**
             * Decodes a RoomTrusteeResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomTrusteeResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomTrusteeResp;

            /**
             * Verifies a RoomTrusteeResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomTrusteeResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomTrusteeResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomTrusteeResp;

            /**
             * Creates a plain object from a RoomTrusteeResp message. Also converts values to other types if specified.
             * @param message RoomTrusteeResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomTrusteeResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomTrusteeResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomTrusteeResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomSeatJoinedPush. */
        interface IRoomSeatJoinedPush {

            /** RoomSeatJoinedPush seat */
            seat?: (simplegoactor.client.IRoomSeatInfo|null);

            /** RoomSeatJoinedPush ownerId */
            ownerId?: (number|Long|null);

            /** RoomSeatJoinedPush bankerSeat */
            bankerSeat?: (number|null);
        }

        /** Represents a RoomSeatJoinedPush. */
        class RoomSeatJoinedPush implements IRoomSeatJoinedPush {

            /**
             * Constructs a new RoomSeatJoinedPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomSeatJoinedPush);

            /** RoomSeatJoinedPush seat. */
            public seat?: (simplegoactor.client.IRoomSeatInfo|null);

            /** RoomSeatJoinedPush ownerId. */
            public ownerId: (number|Long);

            /** RoomSeatJoinedPush bankerSeat. */
            public bankerSeat: number;

            /**
             * Creates a new RoomSeatJoinedPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomSeatJoinedPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomSeatJoinedPush): simplegoactor.client.RoomSeatJoinedPush;

            /**
             * Encodes the specified RoomSeatJoinedPush message. Does not implicitly {@link simplegoactor.client.RoomSeatJoinedPush.verify|verify} messages.
             * @param message RoomSeatJoinedPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomSeatJoinedPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomSeatJoinedPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomSeatJoinedPush.verify|verify} messages.
             * @param message RoomSeatJoinedPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomSeatJoinedPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomSeatJoinedPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomSeatJoinedPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomSeatJoinedPush;

            /**
             * Decodes a RoomSeatJoinedPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomSeatJoinedPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomSeatJoinedPush;

            /**
             * Verifies a RoomSeatJoinedPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomSeatJoinedPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomSeatJoinedPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomSeatJoinedPush;

            /**
             * Creates a plain object from a RoomSeatJoinedPush message. Also converts values to other types if specified.
             * @param message RoomSeatJoinedPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomSeatJoinedPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomSeatJoinedPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomSeatJoinedPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomSeatLeftPush. */
        interface IRoomSeatLeftPush {

            /** RoomSeatLeftPush seatIndex */
            seatIndex?: (number|null);

            /** RoomSeatLeftPush playerId */
            playerId?: (number|Long|null);

            /** RoomSeatLeftPush reason */
            reason?: (simplegoactor.client.SeatLeaveReason|null);

            /** RoomSeatLeftPush newOwnerId */
            newOwnerId?: (number|Long|null);

            /** RoomSeatLeftPush newBankerSeat */
            newBankerSeat?: (number|null);
        }

        /** Represents a RoomSeatLeftPush. */
        class RoomSeatLeftPush implements IRoomSeatLeftPush {

            /**
             * Constructs a new RoomSeatLeftPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomSeatLeftPush);

            /** RoomSeatLeftPush seatIndex. */
            public seatIndex: number;

            /** RoomSeatLeftPush playerId. */
            public playerId: (number|Long);

            /** RoomSeatLeftPush reason. */
            public reason: simplegoactor.client.SeatLeaveReason;

            /** RoomSeatLeftPush newOwnerId. */
            public newOwnerId: (number|Long);

            /** RoomSeatLeftPush newBankerSeat. */
            public newBankerSeat: number;

            /**
             * Creates a new RoomSeatLeftPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomSeatLeftPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomSeatLeftPush): simplegoactor.client.RoomSeatLeftPush;

            /**
             * Encodes the specified RoomSeatLeftPush message. Does not implicitly {@link simplegoactor.client.RoomSeatLeftPush.verify|verify} messages.
             * @param message RoomSeatLeftPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomSeatLeftPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomSeatLeftPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomSeatLeftPush.verify|verify} messages.
             * @param message RoomSeatLeftPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomSeatLeftPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomSeatLeftPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomSeatLeftPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomSeatLeftPush;

            /**
             * Decodes a RoomSeatLeftPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomSeatLeftPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomSeatLeftPush;

            /**
             * Verifies a RoomSeatLeftPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomSeatLeftPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomSeatLeftPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomSeatLeftPush;

            /**
             * Creates a plain object from a RoomSeatLeftPush message. Also converts values to other types if specified.
             * @param message RoomSeatLeftPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomSeatLeftPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomSeatLeftPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomSeatLeftPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomSeatStatePush. */
        interface IRoomSeatStatePush {

            /** RoomSeatStatePush playerId */
            playerId?: (number|Long|null);

            /** RoomSeatStatePush seatIndex */
            seatIndex?: (number|null);

            /** RoomSeatStatePush online */
            online?: (boolean|null);
        }

        /** Represents a RoomSeatStatePush. */
        class RoomSeatStatePush implements IRoomSeatStatePush {

            /**
             * Constructs a new RoomSeatStatePush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomSeatStatePush);

            /** RoomSeatStatePush playerId. */
            public playerId: (number|Long);

            /** RoomSeatStatePush seatIndex. */
            public seatIndex: number;

            /** RoomSeatStatePush online. */
            public online: boolean;

            /**
             * Creates a new RoomSeatStatePush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomSeatStatePush instance
             */
            public static create(properties?: simplegoactor.client.IRoomSeatStatePush): simplegoactor.client.RoomSeatStatePush;

            /**
             * Encodes the specified RoomSeatStatePush message. Does not implicitly {@link simplegoactor.client.RoomSeatStatePush.verify|verify} messages.
             * @param message RoomSeatStatePush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomSeatStatePush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomSeatStatePush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomSeatStatePush.verify|verify} messages.
             * @param message RoomSeatStatePush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomSeatStatePush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomSeatStatePush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomSeatStatePush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomSeatStatePush;

            /**
             * Decodes a RoomSeatStatePush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomSeatStatePush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomSeatStatePush;

            /**
             * Verifies a RoomSeatStatePush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomSeatStatePush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomSeatStatePush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomSeatStatePush;

            /**
             * Creates a plain object from a RoomSeatStatePush message. Also converts values to other types if specified.
             * @param message RoomSeatStatePush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomSeatStatePush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomSeatStatePush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomSeatStatePush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomSeatReadyPush. */
        interface IRoomSeatReadyPush {

            /** RoomSeatReadyPush playerId */
            playerId?: (number|Long|null);

            /** RoomSeatReadyPush seatIndex */
            seatIndex?: (number|null);

            /** RoomSeatReadyPush ready */
            ready?: (boolean|null);
        }

        /** Represents a RoomSeatReadyPush. */
        class RoomSeatReadyPush implements IRoomSeatReadyPush {

            /**
             * Constructs a new RoomSeatReadyPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomSeatReadyPush);

            /** RoomSeatReadyPush playerId. */
            public playerId: (number|Long);

            /** RoomSeatReadyPush seatIndex. */
            public seatIndex: number;

            /** RoomSeatReadyPush ready. */
            public ready: boolean;

            /**
             * Creates a new RoomSeatReadyPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomSeatReadyPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomSeatReadyPush): simplegoactor.client.RoomSeatReadyPush;

            /**
             * Encodes the specified RoomSeatReadyPush message. Does not implicitly {@link simplegoactor.client.RoomSeatReadyPush.verify|verify} messages.
             * @param message RoomSeatReadyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomSeatReadyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomSeatReadyPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomSeatReadyPush.verify|verify} messages.
             * @param message RoomSeatReadyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomSeatReadyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomSeatReadyPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomSeatReadyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomSeatReadyPush;

            /**
             * Decodes a RoomSeatReadyPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomSeatReadyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomSeatReadyPush;

            /**
             * Verifies a RoomSeatReadyPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomSeatReadyPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomSeatReadyPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomSeatReadyPush;

            /**
             * Creates a plain object from a RoomSeatReadyPush message. Also converts values to other types if specified.
             * @param message RoomSeatReadyPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomSeatReadyPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomSeatReadyPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomSeatReadyPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomDismissedPush. */
        interface IRoomDismissedPush {

            /** RoomDismissedPush roomId */
            roomId?: (string|null);

            /** RoomDismissedPush reason */
            reason?: (string|null);
        }

        /** Represents a RoomDismissedPush. */
        class RoomDismissedPush implements IRoomDismissedPush {

            /**
             * Constructs a new RoomDismissedPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomDismissedPush);

            /** RoomDismissedPush roomId. */
            public roomId: string;

            /** RoomDismissedPush reason. */
            public reason: string;

            /**
             * Creates a new RoomDismissedPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomDismissedPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomDismissedPush): simplegoactor.client.RoomDismissedPush;

            /**
             * Encodes the specified RoomDismissedPush message. Does not implicitly {@link simplegoactor.client.RoomDismissedPush.verify|verify} messages.
             * @param message RoomDismissedPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomDismissedPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomDismissedPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomDismissedPush.verify|verify} messages.
             * @param message RoomDismissedPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomDismissedPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomDismissedPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomDismissedPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomDismissedPush;

            /**
             * Decodes a RoomDismissedPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomDismissedPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomDismissedPush;

            /**
             * Verifies a RoomDismissedPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomDismissedPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomDismissedPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomDismissedPush;

            /**
             * Creates a plain object from a RoomDismissedPush message. Also converts values to other types if specified.
             * @param message RoomDismissedPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomDismissedPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomDismissedPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomDismissedPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomGameBeginPush. */
        interface IRoomGameBeginPush {

            /** RoomGameBeginPush numOfGames */
            numOfGames?: (number|null);

            /** RoomGameBeginPush bankerSeat */
            bankerSeat?: (number|null);

            /** RoomGameBeginPush countdownSec */
            countdownSec?: (number|null);
        }

        /** Represents a RoomGameBeginPush. */
        class RoomGameBeginPush implements IRoomGameBeginPush {

            /**
             * Constructs a new RoomGameBeginPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomGameBeginPush);

            /** RoomGameBeginPush numOfGames. */
            public numOfGames: number;

            /** RoomGameBeginPush bankerSeat. */
            public bankerSeat: number;

            /** RoomGameBeginPush countdownSec. */
            public countdownSec: number;

            /**
             * Creates a new RoomGameBeginPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomGameBeginPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomGameBeginPush): simplegoactor.client.RoomGameBeginPush;

            /**
             * Encodes the specified RoomGameBeginPush message. Does not implicitly {@link simplegoactor.client.RoomGameBeginPush.verify|verify} messages.
             * @param message RoomGameBeginPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomGameBeginPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomGameBeginPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomGameBeginPush.verify|verify} messages.
             * @param message RoomGameBeginPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomGameBeginPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomGameBeginPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomGameBeginPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomGameBeginPush;

            /**
             * Decodes a RoomGameBeginPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomGameBeginPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomGameBeginPush;

            /**
             * Verifies a RoomGameBeginPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomGameBeginPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomGameBeginPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomGameBeginPush;

            /**
             * Creates a plain object from a RoomGameBeginPush message. Also converts values to other types if specified.
             * @param message RoomGameBeginPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomGameBeginPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomGameBeginPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomGameBeginPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomDice1Push. */
        interface IRoomDice1Push {

            /** RoomDice1Push bankerSeat */
            bankerSeat?: (number|null);

            /** RoomDice1Push dice1 */
            dice1?: (number|null);

            /** RoomDice1Push dice2 */
            dice2?: (number|null);
        }

        /** Represents a RoomDice1Push. */
        class RoomDice1Push implements IRoomDice1Push {

            /**
             * Constructs a new RoomDice1Push.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomDice1Push);

            /** RoomDice1Push bankerSeat. */
            public bankerSeat: number;

            /** RoomDice1Push dice1. */
            public dice1: number;

            /** RoomDice1Push dice2. */
            public dice2: number;

            /**
             * Creates a new RoomDice1Push instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomDice1Push instance
             */
            public static create(properties?: simplegoactor.client.IRoomDice1Push): simplegoactor.client.RoomDice1Push;

            /**
             * Encodes the specified RoomDice1Push message. Does not implicitly {@link simplegoactor.client.RoomDice1Push.verify|verify} messages.
             * @param message RoomDice1Push message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomDice1Push, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomDice1Push message, length delimited. Does not implicitly {@link simplegoactor.client.RoomDice1Push.verify|verify} messages.
             * @param message RoomDice1Push message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomDice1Push, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomDice1Push message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomDice1Push
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomDice1Push;

            /**
             * Decodes a RoomDice1Push message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomDice1Push
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomDice1Push;

            /**
             * Verifies a RoomDice1Push message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomDice1Push message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomDice1Push
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomDice1Push;

            /**
             * Creates a plain object from a RoomDice1Push message. Also converts values to other types if specified.
             * @param message RoomDice1Push
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomDice1Push, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomDice1Push to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomDice1Push
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomDice2WaitPush. */
        interface IRoomDice2WaitPush {

            /** RoomDice2WaitPush rollSeat */
            rollSeat?: (number|null);

            /** RoomDice2WaitPush countdownSec */
            countdownSec?: (number|null);
        }

        /** Represents a RoomDice2WaitPush. */
        class RoomDice2WaitPush implements IRoomDice2WaitPush {

            /**
             * Constructs a new RoomDice2WaitPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomDice2WaitPush);

            /** RoomDice2WaitPush rollSeat. */
            public rollSeat: number;

            /** RoomDice2WaitPush countdownSec. */
            public countdownSec: number;

            /**
             * Creates a new RoomDice2WaitPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomDice2WaitPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomDice2WaitPush): simplegoactor.client.RoomDice2WaitPush;

            /**
             * Encodes the specified RoomDice2WaitPush message. Does not implicitly {@link simplegoactor.client.RoomDice2WaitPush.verify|verify} messages.
             * @param message RoomDice2WaitPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomDice2WaitPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomDice2WaitPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomDice2WaitPush.verify|verify} messages.
             * @param message RoomDice2WaitPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomDice2WaitPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomDice2WaitPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomDice2WaitPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomDice2WaitPush;

            /**
             * Decodes a RoomDice2WaitPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomDice2WaitPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomDice2WaitPush;

            /**
             * Verifies a RoomDice2WaitPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomDice2WaitPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomDice2WaitPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomDice2WaitPush;

            /**
             * Creates a plain object from a RoomDice2WaitPush message. Also converts values to other types if specified.
             * @param message RoomDice2WaitPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomDice2WaitPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomDice2WaitPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomDice2WaitPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomDice2Push. */
        interface IRoomDice2Push {

            /** RoomDice2Push rollSeat */
            rollSeat?: (number|null);

            /** RoomDice2Push dice1 */
            dice1?: (number|null);

            /** RoomDice2Push dice2 */
            dice2?: (number|null);
        }

        /** Represents a RoomDice2Push. */
        class RoomDice2Push implements IRoomDice2Push {

            /**
             * Constructs a new RoomDice2Push.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomDice2Push);

            /** RoomDice2Push rollSeat. */
            public rollSeat: number;

            /** RoomDice2Push dice1. */
            public dice1: number;

            /** RoomDice2Push dice2. */
            public dice2: number;

            /**
             * Creates a new RoomDice2Push instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomDice2Push instance
             */
            public static create(properties?: simplegoactor.client.IRoomDice2Push): simplegoactor.client.RoomDice2Push;

            /**
             * Encodes the specified RoomDice2Push message. Does not implicitly {@link simplegoactor.client.RoomDice2Push.verify|verify} messages.
             * @param message RoomDice2Push message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomDice2Push, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomDice2Push message, length delimited. Does not implicitly {@link simplegoactor.client.RoomDice2Push.verify|verify} messages.
             * @param message RoomDice2Push message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomDice2Push, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomDice2Push message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomDice2Push
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomDice2Push;

            /**
             * Decodes a RoomDice2Push message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomDice2Push
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomDice2Push;

            /**
             * Verifies a RoomDice2Push message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomDice2Push message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomDice2Push
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomDice2Push;

            /**
             * Creates a plain object from a RoomDice2Push message. Also converts values to other types if specified.
             * @param message RoomDice2Push
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomDice2Push, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomDice2Push to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomDice2Push
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomDealPush. */
        interface IRoomDealPush {

            /** RoomDealPush holds */
            holds?: (number[]|null);

            /** RoomDealPush fanTile */
            fanTile?: (number|null);

            /** RoomDealPush hunTile */
            hunTile?: (number|null);

            /** RoomDealPush remainNormal */
            remainNormal?: (number|null);

            /** RoomDealPush remainGang */
            remainGang?: (number|null);
        }

        /** Represents a RoomDealPush. */
        class RoomDealPush implements IRoomDealPush {

            /**
             * Constructs a new RoomDealPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomDealPush);

            /** RoomDealPush holds. */
            public holds: number[];

            /** RoomDealPush fanTile. */
            public fanTile: number;

            /** RoomDealPush hunTile. */
            public hunTile: number;

            /** RoomDealPush remainNormal. */
            public remainNormal: number;

            /** RoomDealPush remainGang. */
            public remainGang: number;

            /**
             * Creates a new RoomDealPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomDealPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomDealPush): simplegoactor.client.RoomDealPush;

            /**
             * Encodes the specified RoomDealPush message. Does not implicitly {@link simplegoactor.client.RoomDealPush.verify|verify} messages.
             * @param message RoomDealPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomDealPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomDealPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomDealPush.verify|verify} messages.
             * @param message RoomDealPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomDealPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomDealPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomDealPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomDealPush;

            /**
             * Decodes a RoomDealPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomDealPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomDealPush;

            /**
             * Verifies a RoomDealPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomDealPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomDealPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomDealPush;

            /**
             * Creates a plain object from a RoomDealPush message. Also converts values to other types if specified.
             * @param message RoomDealPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomDealPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomDealPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomDealPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomMjCountPush. */
        interface IRoomMjCountPush {

            /** RoomMjCountPush remainNormal */
            remainNormal?: (number|null);

            /** RoomMjCountPush remainGang */
            remainGang?: (number|null);
        }

        /** Represents a RoomMjCountPush. */
        class RoomMjCountPush implements IRoomMjCountPush {

            /**
             * Constructs a new RoomMjCountPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomMjCountPush);

            /** RoomMjCountPush remainNormal. */
            public remainNormal: number;

            /** RoomMjCountPush remainGang. */
            public remainGang: number;

            /**
             * Creates a new RoomMjCountPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomMjCountPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomMjCountPush): simplegoactor.client.RoomMjCountPush;

            /**
             * Encodes the specified RoomMjCountPush message. Does not implicitly {@link simplegoactor.client.RoomMjCountPush.verify|verify} messages.
             * @param message RoomMjCountPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomMjCountPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomMjCountPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomMjCountPush.verify|verify} messages.
             * @param message RoomMjCountPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomMjCountPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomMjCountPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomMjCountPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomMjCountPush;

            /**
             * Decodes a RoomMjCountPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomMjCountPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomMjCountPush;

            /**
             * Verifies a RoomMjCountPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomMjCountPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomMjCountPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomMjCountPush;

            /**
             * Creates a plain object from a RoomMjCountPush message. Also converts values to other types if specified.
             * @param message RoomMjCountPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomMjCountPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomMjCountPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomMjCountPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomTurnPush. */
        interface IRoomTurnPush {

            /** RoomTurnPush turnPlayerId */
            turnPlayerId?: (number|Long|null);

            /** RoomTurnPush turnSeat */
            turnSeat?: (number|null);

            /** RoomTurnPush countdownSec */
            countdownSec?: (number|null);

            /** RoomTurnPush remainNormal */
            remainNormal?: (number|null);

            /** RoomTurnPush remainGang */
            remainGang?: (number|null);
        }

        /** Represents a RoomTurnPush. */
        class RoomTurnPush implements IRoomTurnPush {

            /**
             * Constructs a new RoomTurnPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomTurnPush);

            /** RoomTurnPush turnPlayerId. */
            public turnPlayerId: (number|Long);

            /** RoomTurnPush turnSeat. */
            public turnSeat: number;

            /** RoomTurnPush countdownSec. */
            public countdownSec: number;

            /** RoomTurnPush remainNormal. */
            public remainNormal: number;

            /** RoomTurnPush remainGang. */
            public remainGang: number;

            /**
             * Creates a new RoomTurnPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomTurnPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomTurnPush): simplegoactor.client.RoomTurnPush;

            /**
             * Encodes the specified RoomTurnPush message. Does not implicitly {@link simplegoactor.client.RoomTurnPush.verify|verify} messages.
             * @param message RoomTurnPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomTurnPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomTurnPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomTurnPush.verify|verify} messages.
             * @param message RoomTurnPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomTurnPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomTurnPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomTurnPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomTurnPush;

            /**
             * Decodes a RoomTurnPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomTurnPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomTurnPush;

            /**
             * Verifies a RoomTurnPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomTurnPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomTurnPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomTurnPush;

            /**
             * Creates a plain object from a RoomTurnPush message. Also converts values to other types if specified.
             * @param message RoomTurnPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomTurnPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomTurnPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomTurnPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomMoPaiPush. */
        interface IRoomMoPaiPush {

            /** RoomMoPaiPush tile */
            tile?: (number|null);

            /** RoomMoPaiPush isGangDraw */
            isGangDraw?: (boolean|null);
        }

        /** Represents a RoomMoPaiPush. */
        class RoomMoPaiPush implements IRoomMoPaiPush {

            /**
             * Constructs a new RoomMoPaiPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomMoPaiPush);

            /** RoomMoPaiPush tile. */
            public tile: number;

            /** RoomMoPaiPush isGangDraw. */
            public isGangDraw: boolean;

            /**
             * Creates a new RoomMoPaiPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomMoPaiPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomMoPaiPush): simplegoactor.client.RoomMoPaiPush;

            /**
             * Encodes the specified RoomMoPaiPush message. Does not implicitly {@link simplegoactor.client.RoomMoPaiPush.verify|verify} messages.
             * @param message RoomMoPaiPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomMoPaiPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomMoPaiPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomMoPaiPush.verify|verify} messages.
             * @param message RoomMoPaiPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomMoPaiPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomMoPaiPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomMoPaiPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomMoPaiPush;

            /**
             * Decodes a RoomMoPaiPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomMoPaiPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomMoPaiPush;

            /**
             * Verifies a RoomMoPaiPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomMoPaiPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomMoPaiPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomMoPaiPush;

            /**
             * Creates a plain object from a RoomMoPaiPush message. Also converts values to other types if specified.
             * @param message RoomMoPaiPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomMoPaiPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomMoPaiPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomMoPaiPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomChuPaiNotifyPush. */
        interface IRoomChuPaiNotifyPush {

            /** RoomChuPaiNotifyPush playerId */
            playerId?: (number|Long|null);

            /** RoomChuPaiNotifyPush seatIndex */
            seatIndex?: (number|null);

            /** RoomChuPaiNotifyPush tile */
            tile?: (number|null);

            /** RoomChuPaiNotifyPush autoByTrustee */
            autoByTrustee?: (boolean|null);
        }

        /** Represents a RoomChuPaiNotifyPush. */
        class RoomChuPaiNotifyPush implements IRoomChuPaiNotifyPush {

            /**
             * Constructs a new RoomChuPaiNotifyPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomChuPaiNotifyPush);

            /** RoomChuPaiNotifyPush playerId. */
            public playerId: (number|Long);

            /** RoomChuPaiNotifyPush seatIndex. */
            public seatIndex: number;

            /** RoomChuPaiNotifyPush tile. */
            public tile: number;

            /** RoomChuPaiNotifyPush autoByTrustee. */
            public autoByTrustee: boolean;

            /**
             * Creates a new RoomChuPaiNotifyPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomChuPaiNotifyPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomChuPaiNotifyPush): simplegoactor.client.RoomChuPaiNotifyPush;

            /**
             * Encodes the specified RoomChuPaiNotifyPush message. Does not implicitly {@link simplegoactor.client.RoomChuPaiNotifyPush.verify|verify} messages.
             * @param message RoomChuPaiNotifyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomChuPaiNotifyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomChuPaiNotifyPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomChuPaiNotifyPush.verify|verify} messages.
             * @param message RoomChuPaiNotifyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomChuPaiNotifyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomChuPaiNotifyPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomChuPaiNotifyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomChuPaiNotifyPush;

            /**
             * Decodes a RoomChuPaiNotifyPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomChuPaiNotifyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomChuPaiNotifyPush;

            /**
             * Verifies a RoomChuPaiNotifyPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomChuPaiNotifyPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomChuPaiNotifyPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomChuPaiNotifyPush;

            /**
             * Creates a plain object from a RoomChuPaiNotifyPush message. Also converts values to other types if specified.
             * @param message RoomChuPaiNotifyPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomChuPaiNotifyPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomChuPaiNotifyPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomChuPaiNotifyPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomActionPush. */
        interface IRoomActionPush {

            /** RoomActionPush seatIndex */
            seatIndex?: (number|null);

            /** RoomActionPush targetTile */
            targetTile?: (number|null);

            /** RoomActionPush canPeng */
            canPeng?: (boolean|null);

            /** RoomActionPush canGang */
            canGang?: (boolean|null);

            /** RoomActionPush gangTiles */
            gangTiles?: (number[]|null);

            /** RoomActionPush canHu */
            canHu?: (boolean|null);

            /** RoomActionPush countdownSec */
            countdownSec?: (number|null);
        }

        /** Represents a RoomActionPush. */
        class RoomActionPush implements IRoomActionPush {

            /**
             * Constructs a new RoomActionPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomActionPush);

            /** RoomActionPush seatIndex. */
            public seatIndex: number;

            /** RoomActionPush targetTile. */
            public targetTile: number;

            /** RoomActionPush canPeng. */
            public canPeng: boolean;

            /** RoomActionPush canGang. */
            public canGang: boolean;

            /** RoomActionPush gangTiles. */
            public gangTiles: number[];

            /** RoomActionPush canHu. */
            public canHu: boolean;

            /** RoomActionPush countdownSec. */
            public countdownSec: number;

            /**
             * Creates a new RoomActionPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomActionPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomActionPush): simplegoactor.client.RoomActionPush;

            /**
             * Encodes the specified RoomActionPush message. Does not implicitly {@link simplegoactor.client.RoomActionPush.verify|verify} messages.
             * @param message RoomActionPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomActionPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomActionPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomActionPush.verify|verify} messages.
             * @param message RoomActionPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomActionPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomActionPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomActionPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomActionPush;

            /**
             * Decodes a RoomActionPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomActionPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomActionPush;

            /**
             * Verifies a RoomActionPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomActionPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomActionPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomActionPush;

            /**
             * Creates a plain object from a RoomActionPush message. Also converts values to other types if specified.
             * @param message RoomActionPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomActionPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomActionPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomActionPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomPengNotifyPush. */
        interface IRoomPengNotifyPush {

            /** RoomPengNotifyPush playerId */
            playerId?: (number|Long|null);

            /** RoomPengNotifyPush seatIndex */
            seatIndex?: (number|null);

            /** RoomPengNotifyPush fromSeat */
            fromSeat?: (number|null);

            /** RoomPengNotifyPush tile */
            tile?: (number|null);
        }

        /** Represents a RoomPengNotifyPush. */
        class RoomPengNotifyPush implements IRoomPengNotifyPush {

            /**
             * Constructs a new RoomPengNotifyPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomPengNotifyPush);

            /** RoomPengNotifyPush playerId. */
            public playerId: (number|Long);

            /** RoomPengNotifyPush seatIndex. */
            public seatIndex: number;

            /** RoomPengNotifyPush fromSeat. */
            public fromSeat: number;

            /** RoomPengNotifyPush tile. */
            public tile: number;

            /**
             * Creates a new RoomPengNotifyPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomPengNotifyPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomPengNotifyPush): simplegoactor.client.RoomPengNotifyPush;

            /**
             * Encodes the specified RoomPengNotifyPush message. Does not implicitly {@link simplegoactor.client.RoomPengNotifyPush.verify|verify} messages.
             * @param message RoomPengNotifyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomPengNotifyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomPengNotifyPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomPengNotifyPush.verify|verify} messages.
             * @param message RoomPengNotifyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomPengNotifyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomPengNotifyPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomPengNotifyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomPengNotifyPush;

            /**
             * Decodes a RoomPengNotifyPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomPengNotifyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomPengNotifyPush;

            /**
             * Verifies a RoomPengNotifyPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomPengNotifyPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomPengNotifyPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomPengNotifyPush;

            /**
             * Creates a plain object from a RoomPengNotifyPush message. Also converts values to other types if specified.
             * @param message RoomPengNotifyPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomPengNotifyPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomPengNotifyPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomPengNotifyPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomGangNotifyPush. */
        interface IRoomGangNotifyPush {

            /** RoomGangNotifyPush playerId */
            playerId?: (number|Long|null);

            /** RoomGangNotifyPush seatIndex */
            seatIndex?: (number|null);

            /** RoomGangNotifyPush fromSeat */
            fromSeat?: (number|null);

            /** RoomGangNotifyPush tile */
            tile?: (number|null);

            /** RoomGangNotifyPush gangType */
            gangType?: (simplegoactor.client.GangType|null);
        }

        /** Represents a RoomGangNotifyPush. */
        class RoomGangNotifyPush implements IRoomGangNotifyPush {

            /**
             * Constructs a new RoomGangNotifyPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomGangNotifyPush);

            /** RoomGangNotifyPush playerId. */
            public playerId: (number|Long);

            /** RoomGangNotifyPush seatIndex. */
            public seatIndex: number;

            /** RoomGangNotifyPush fromSeat. */
            public fromSeat: number;

            /** RoomGangNotifyPush tile. */
            public tile: number;

            /** RoomGangNotifyPush gangType. */
            public gangType: simplegoactor.client.GangType;

            /**
             * Creates a new RoomGangNotifyPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomGangNotifyPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomGangNotifyPush): simplegoactor.client.RoomGangNotifyPush;

            /**
             * Encodes the specified RoomGangNotifyPush message. Does not implicitly {@link simplegoactor.client.RoomGangNotifyPush.verify|verify} messages.
             * @param message RoomGangNotifyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomGangNotifyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomGangNotifyPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomGangNotifyPush.verify|verify} messages.
             * @param message RoomGangNotifyPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomGangNotifyPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomGangNotifyPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomGangNotifyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomGangNotifyPush;

            /**
             * Decodes a RoomGangNotifyPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomGangNotifyPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomGangNotifyPush;

            /**
             * Verifies a RoomGangNotifyPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomGangNotifyPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomGangNotifyPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomGangNotifyPush;

            /**
             * Creates a plain object from a RoomGangNotifyPush message. Also converts values to other types if specified.
             * @param message RoomGangNotifyPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomGangNotifyPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomGangNotifyPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomGangNotifyPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomHuPush. */
        interface IRoomHuPush {

            /** RoomHuPush seatIndex */
            seatIndex?: (number|null);

            /** RoomHuPush huTile */
            huTile?: (number|null);
        }

        /** Represents a RoomHuPush. */
        class RoomHuPush implements IRoomHuPush {

            /**
             * Constructs a new RoomHuPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomHuPush);

            /** RoomHuPush seatIndex. */
            public seatIndex: number;

            /** RoomHuPush huTile. */
            public huTile: number;

            /**
             * Creates a new RoomHuPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomHuPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomHuPush): simplegoactor.client.RoomHuPush;

            /**
             * Encodes the specified RoomHuPush message. Does not implicitly {@link simplegoactor.client.RoomHuPush.verify|verify} messages.
             * @param message RoomHuPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomHuPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomHuPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomHuPush.verify|verify} messages.
             * @param message RoomHuPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomHuPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomHuPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomHuPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomHuPush;

            /**
             * Decodes a RoomHuPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomHuPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomHuPush;

            /**
             * Verifies a RoomHuPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomHuPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomHuPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomHuPush;

            /**
             * Creates a plain object from a RoomHuPush message. Also converts values to other types if specified.
             * @param message RoomHuPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomHuPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomHuPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomHuPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomGuoResultPush. */
        interface IRoomGuoResultPush {
        }

        /** Represents a RoomGuoResultPush. */
        class RoomGuoResultPush implements IRoomGuoResultPush {

            /**
             * Constructs a new RoomGuoResultPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomGuoResultPush);

            /**
             * Creates a new RoomGuoResultPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomGuoResultPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomGuoResultPush): simplegoactor.client.RoomGuoResultPush;

            /**
             * Encodes the specified RoomGuoResultPush message. Does not implicitly {@link simplegoactor.client.RoomGuoResultPush.verify|verify} messages.
             * @param message RoomGuoResultPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomGuoResultPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomGuoResultPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomGuoResultPush.verify|verify} messages.
             * @param message RoomGuoResultPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomGuoResultPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomGuoResultPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomGuoResultPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomGuoResultPush;

            /**
             * Decodes a RoomGuoResultPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomGuoResultPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomGuoResultPush;

            /**
             * Verifies a RoomGuoResultPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomGuoResultPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomGuoResultPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomGuoResultPush;

            /**
             * Creates a plain object from a RoomGuoResultPush message. Also converts values to other types if specified.
             * @param message RoomGuoResultPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomGuoResultPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomGuoResultPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomGuoResultPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomTrusteePush. */
        interface IRoomTrusteePush {

            /** RoomTrusteePush playerId */
            playerId?: (number|Long|null);

            /** RoomTrusteePush seatIndex */
            seatIndex?: (number|null);

            /** RoomTrusteePush trustee */
            trustee?: (boolean|null);
        }

        /** Represents a RoomTrusteePush. */
        class RoomTrusteePush implements IRoomTrusteePush {

            /**
             * Constructs a new RoomTrusteePush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomTrusteePush);

            /** RoomTrusteePush playerId. */
            public playerId: (number|Long);

            /** RoomTrusteePush seatIndex. */
            public seatIndex: number;

            /** RoomTrusteePush trustee. */
            public trustee: boolean;

            /**
             * Creates a new RoomTrusteePush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomTrusteePush instance
             */
            public static create(properties?: simplegoactor.client.IRoomTrusteePush): simplegoactor.client.RoomTrusteePush;

            /**
             * Encodes the specified RoomTrusteePush message. Does not implicitly {@link simplegoactor.client.RoomTrusteePush.verify|verify} messages.
             * @param message RoomTrusteePush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomTrusteePush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomTrusteePush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomTrusteePush.verify|verify} messages.
             * @param message RoomTrusteePush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomTrusteePush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomTrusteePush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomTrusteePush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomTrusteePush;

            /**
             * Decodes a RoomTrusteePush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomTrusteePush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomTrusteePush;

            /**
             * Verifies a RoomTrusteePush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomTrusteePush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomTrusteePush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomTrusteePush;

            /**
             * Creates a plain object from a RoomTrusteePush message. Also converts values to other types if specified.
             * @param message RoomTrusteePush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomTrusteePush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomTrusteePush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomTrusteePush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomRoundOverPush. */
        interface IRoomRoundOverPush {

            /** RoomRoundOverPush isHuangZhuang */
            isHuangZhuang?: (boolean|null);

            /** RoomRoundOverPush forceEnd */
            forceEnd?: (boolean|null);

            /** RoomRoundOverPush winnerSeat */
            winnerSeat?: (number|null);

            /** RoomRoundOverPush nextBankerSeat */
            nextBankerSeat?: (number|null);

            /** RoomRoundOverPush fanTile */
            fanTile?: (number|null);

            /** RoomRoundOverPush hunTile */
            hunTile?: (number|null);

            /** RoomRoundOverPush baseMoney */
            baseMoney?: (number|Long|null);

            /** RoomRoundOverPush results */
            results?: (simplegoactor.client.IRoundSeatResult[]|null);
        }

        /** Represents a RoomRoundOverPush. */
        class RoomRoundOverPush implements IRoomRoundOverPush {

            /**
             * Constructs a new RoomRoundOverPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomRoundOverPush);

            /** RoomRoundOverPush isHuangZhuang. */
            public isHuangZhuang: boolean;

            /** RoomRoundOverPush forceEnd. */
            public forceEnd: boolean;

            /** RoomRoundOverPush winnerSeat. */
            public winnerSeat: number;

            /** RoomRoundOverPush nextBankerSeat. */
            public nextBankerSeat: number;

            /** RoomRoundOverPush fanTile. */
            public fanTile: number;

            /** RoomRoundOverPush hunTile. */
            public hunTile: number;

            /** RoomRoundOverPush baseMoney. */
            public baseMoney: (number|Long);

            /** RoomRoundOverPush results. */
            public results: simplegoactor.client.IRoundSeatResult[];

            /**
             * Creates a new RoomRoundOverPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomRoundOverPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomRoundOverPush): simplegoactor.client.RoomRoundOverPush;

            /**
             * Encodes the specified RoomRoundOverPush message. Does not implicitly {@link simplegoactor.client.RoomRoundOverPush.verify|verify} messages.
             * @param message RoomRoundOverPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomRoundOverPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomRoundOverPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomRoundOverPush.verify|verify} messages.
             * @param message RoomRoundOverPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomRoundOverPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomRoundOverPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomRoundOverPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomRoundOverPush;

            /**
             * Decodes a RoomRoundOverPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomRoundOverPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomRoundOverPush;

            /**
             * Verifies a RoomRoundOverPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomRoundOverPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomRoundOverPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomRoundOverPush;

            /**
             * Creates a plain object from a RoomRoundOverPush message. Also converts values to other types if specified.
             * @param message RoomRoundOverPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomRoundOverPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomRoundOverPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomRoundOverPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomGameSyncPush. */
        interface IRoomGameSyncPush {

            /** RoomGameSyncPush phase */
            phase?: (simplegoactor.client.RoomPhase|null);

            /** RoomGameSyncPush phaseRemainSec */
            phaseRemainSec?: (number|null);

            /** RoomGameSyncPush remainNormal */
            remainNormal?: (number|null);

            /** RoomGameSyncPush remainGang */
            remainGang?: (number|null);

            /** RoomGameSyncPush bankerSeat */
            bankerSeat?: (number|null);

            /** RoomGameSyncPush turnSeat */
            turnSeat?: (number|null);

            /** RoomGameSyncPush lastChuTile */
            lastChuTile?: (number|null);

            /** RoomGameSyncPush lastChuSeat */
            lastChuSeat?: (number|null);

            /** RoomGameSyncPush dice1 */
            dice1?: (simplegoactor.client.IDiceInfo|null);

            /** RoomGameSyncPush dice2 */
            dice2?: (simplegoactor.client.IDiceInfo|null);

            /** RoomGameSyncPush secondDiceSeat */
            secondDiceSeat?: (number|null);

            /** RoomGameSyncPush fanTile */
            fanTile?: (number|null);

            /** RoomGameSyncPush hunTile */
            hunTile?: (number|null);

            /** RoomGameSyncPush seats */
            seats?: (simplegoactor.client.ISyncSeatState[]|null);

            /** RoomGameSyncPush pendingAction */
            pendingAction?: (simplegoactor.client.IRoomActionPush|null);
        }

        /** Represents a RoomGameSyncPush. */
        class RoomGameSyncPush implements IRoomGameSyncPush {

            /**
             * Constructs a new RoomGameSyncPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomGameSyncPush);

            /** RoomGameSyncPush phase. */
            public phase: simplegoactor.client.RoomPhase;

            /** RoomGameSyncPush phaseRemainSec. */
            public phaseRemainSec: number;

            /** RoomGameSyncPush remainNormal. */
            public remainNormal: number;

            /** RoomGameSyncPush remainGang. */
            public remainGang: number;

            /** RoomGameSyncPush bankerSeat. */
            public bankerSeat: number;

            /** RoomGameSyncPush turnSeat. */
            public turnSeat: number;

            /** RoomGameSyncPush lastChuTile. */
            public lastChuTile: number;

            /** RoomGameSyncPush lastChuSeat. */
            public lastChuSeat: number;

            /** RoomGameSyncPush dice1. */
            public dice1?: (simplegoactor.client.IDiceInfo|null);

            /** RoomGameSyncPush dice2. */
            public dice2?: (simplegoactor.client.IDiceInfo|null);

            /** RoomGameSyncPush secondDiceSeat. */
            public secondDiceSeat: number;

            /** RoomGameSyncPush fanTile. */
            public fanTile: number;

            /** RoomGameSyncPush hunTile. */
            public hunTile: number;

            /** RoomGameSyncPush seats. */
            public seats: simplegoactor.client.ISyncSeatState[];

            /** RoomGameSyncPush pendingAction. */
            public pendingAction?: (simplegoactor.client.IRoomActionPush|null);

            /**
             * Creates a new RoomGameSyncPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomGameSyncPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomGameSyncPush): simplegoactor.client.RoomGameSyncPush;

            /**
             * Encodes the specified RoomGameSyncPush message. Does not implicitly {@link simplegoactor.client.RoomGameSyncPush.verify|verify} messages.
             * @param message RoomGameSyncPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomGameSyncPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomGameSyncPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomGameSyncPush.verify|verify} messages.
             * @param message RoomGameSyncPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomGameSyncPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomGameSyncPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomGameSyncPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomGameSyncPush;

            /**
             * Decodes a RoomGameSyncPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomGameSyncPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomGameSyncPush;

            /**
             * Verifies a RoomGameSyncPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomGameSyncPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomGameSyncPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomGameSyncPush;

            /**
             * Creates a plain object from a RoomGameSyncPush message. Also converts values to other types if specified.
             * @param message RoomGameSyncPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomGameSyncPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomGameSyncPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomGameSyncPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a DiceInfo. */
        interface IDiceInfo {

            /** DiceInfo rollSeat */
            rollSeat?: (number|null);

            /** DiceInfo dice1 */
            dice1?: (number|null);

            /** DiceInfo dice2 */
            dice2?: (number|null);
        }

        /** Represents a DiceInfo. */
        class DiceInfo implements IDiceInfo {

            /**
             * Constructs a new DiceInfo.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IDiceInfo);

            /** DiceInfo rollSeat. */
            public rollSeat: number;

            /** DiceInfo dice1. */
            public dice1: number;

            /** DiceInfo dice2. */
            public dice2: number;

            /**
             * Creates a new DiceInfo instance using the specified properties.
             * @param [properties] Properties to set
             * @returns DiceInfo instance
             */
            public static create(properties?: simplegoactor.client.IDiceInfo): simplegoactor.client.DiceInfo;

            /**
             * Encodes the specified DiceInfo message. Does not implicitly {@link simplegoactor.client.DiceInfo.verify|verify} messages.
             * @param message DiceInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IDiceInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified DiceInfo message, length delimited. Does not implicitly {@link simplegoactor.client.DiceInfo.verify|verify} messages.
             * @param message DiceInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IDiceInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a DiceInfo message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns DiceInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.DiceInfo;

            /**
             * Decodes a DiceInfo message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns DiceInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.DiceInfo;

            /**
             * Verifies a DiceInfo message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a DiceInfo message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns DiceInfo
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.DiceInfo;

            /**
             * Creates a plain object from a DiceInfo message. Also converts values to other types if specified.
             * @param message DiceInfo
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.DiceInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this DiceInfo to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for DiceInfo
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a PengMeldInfo. */
        interface IPengMeldInfo {

            /** PengMeldInfo tile */
            tile?: (number|null);

            /** PengMeldInfo fromSeat */
            fromSeat?: (number|null);
        }

        /** Represents a PengMeldInfo. */
        class PengMeldInfo implements IPengMeldInfo {

            /**
             * Constructs a new PengMeldInfo.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IPengMeldInfo);

            /** PengMeldInfo tile. */
            public tile: number;

            /** PengMeldInfo fromSeat. */
            public fromSeat: number;

            /**
             * Creates a new PengMeldInfo instance using the specified properties.
             * @param [properties] Properties to set
             * @returns PengMeldInfo instance
             */
            public static create(properties?: simplegoactor.client.IPengMeldInfo): simplegoactor.client.PengMeldInfo;

            /**
             * Encodes the specified PengMeldInfo message. Does not implicitly {@link simplegoactor.client.PengMeldInfo.verify|verify} messages.
             * @param message PengMeldInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IPengMeldInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified PengMeldInfo message, length delimited. Does not implicitly {@link simplegoactor.client.PengMeldInfo.verify|verify} messages.
             * @param message PengMeldInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IPengMeldInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a PengMeldInfo message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns PengMeldInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.PengMeldInfo;

            /**
             * Decodes a PengMeldInfo message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns PengMeldInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.PengMeldInfo;

            /**
             * Verifies a PengMeldInfo message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a PengMeldInfo message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns PengMeldInfo
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.PengMeldInfo;

            /**
             * Creates a plain object from a PengMeldInfo message. Also converts values to other types if specified.
             * @param message PengMeldInfo
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.PengMeldInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this PengMeldInfo to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for PengMeldInfo
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a GangMeldInfo. */
        interface IGangMeldInfo {

            /** GangMeldInfo tile */
            tile?: (number|null);

            /** GangMeldInfo gangType */
            gangType?: (simplegoactor.client.GangType|null);

            /** GangMeldInfo fromSeat */
            fromSeat?: (number|null);
        }

        /** Represents a GangMeldInfo. */
        class GangMeldInfo implements IGangMeldInfo {

            /**
             * Constructs a new GangMeldInfo.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IGangMeldInfo);

            /** GangMeldInfo tile. */
            public tile: number;

            /** GangMeldInfo gangType. */
            public gangType: simplegoactor.client.GangType;

            /** GangMeldInfo fromSeat. */
            public fromSeat: number;

            /**
             * Creates a new GangMeldInfo instance using the specified properties.
             * @param [properties] Properties to set
             * @returns GangMeldInfo instance
             */
            public static create(properties?: simplegoactor.client.IGangMeldInfo): simplegoactor.client.GangMeldInfo;

            /**
             * Encodes the specified GangMeldInfo message. Does not implicitly {@link simplegoactor.client.GangMeldInfo.verify|verify} messages.
             * @param message GangMeldInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IGangMeldInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified GangMeldInfo message, length delimited. Does not implicitly {@link simplegoactor.client.GangMeldInfo.verify|verify} messages.
             * @param message GangMeldInfo message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IGangMeldInfo, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a GangMeldInfo message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns GangMeldInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.GangMeldInfo;

            /**
             * Decodes a GangMeldInfo message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns GangMeldInfo
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.GangMeldInfo;

            /**
             * Verifies a GangMeldInfo message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a GangMeldInfo message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns GangMeldInfo
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.GangMeldInfo;

            /**
             * Creates a plain object from a GangMeldInfo message. Also converts values to other types if specified.
             * @param message GangMeldInfo
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.GangMeldInfo, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this GangMeldInfo to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for GangMeldInfo
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoundSeatResult. */
        interface IRoundSeatResult {

            /** RoundSeatResult seatIndex */
            seatIndex?: (number|null);

            /** RoundSeatResult playerId */
            playerId?: (number|Long|null);

            /** RoundSeatResult nickname */
            nickname?: (string|null);

            /** RoundSeatResult headImgUrl */
            headImgUrl?: (string|null);

            /** RoundSeatResult isWinner */
            isWinner?: (boolean|null);

            /** RoundSeatResult holds */
            holds?: (number[]|null);

            /** RoundSeatResult pengs */
            pengs?: (simplegoactor.client.IPengMeldInfo[]|null);

            /** RoundSeatResult gangs */
            gangs?: (simplegoactor.client.IGangMeldInfo[]|null);

            /** RoundSeatResult anGangCount */
            anGangCount?: (number|null);

            /** RoundSeatResult mingGangCount */
            mingGangCount?: (number|null);

            /** RoundSeatResult beiGangCount */
            beiGangCount?: (number|null);

            /** RoundSeatResult rawDelta */
            rawDelta?: (number|Long|null);

            /** RoundSeatResult taxCoins */
            taxCoins?: (number|Long|null);

            /** RoundSeatResult finalDelta */
            finalDelta?: (number|Long|null);

            /** RoundSeatResult afterCoins */
            afterCoins?: (number|Long|null);

            /** RoundSeatResult kickedLowCoins */
            kickedLowCoins?: (boolean|null);
        }

        /** Represents a RoundSeatResult. */
        class RoundSeatResult implements IRoundSeatResult {

            /**
             * Constructs a new RoundSeatResult.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoundSeatResult);

            /** RoundSeatResult seatIndex. */
            public seatIndex: number;

            /** RoundSeatResult playerId. */
            public playerId: (number|Long);

            /** RoundSeatResult nickname. */
            public nickname: string;

            /** RoundSeatResult headImgUrl. */
            public headImgUrl: string;

            /** RoundSeatResult isWinner. */
            public isWinner: boolean;

            /** RoundSeatResult holds. */
            public holds: number[];

            /** RoundSeatResult pengs. */
            public pengs: simplegoactor.client.IPengMeldInfo[];

            /** RoundSeatResult gangs. */
            public gangs: simplegoactor.client.IGangMeldInfo[];

            /** RoundSeatResult anGangCount. */
            public anGangCount: number;

            /** RoundSeatResult mingGangCount. */
            public mingGangCount: number;

            /** RoundSeatResult beiGangCount. */
            public beiGangCount: number;

            /** RoundSeatResult rawDelta. */
            public rawDelta: (number|Long);

            /** RoundSeatResult taxCoins. */
            public taxCoins: (number|Long);

            /** RoundSeatResult finalDelta. */
            public finalDelta: (number|Long);

            /** RoundSeatResult afterCoins. */
            public afterCoins: (number|Long);

            /** RoundSeatResult kickedLowCoins. */
            public kickedLowCoins: boolean;

            /**
             * Creates a new RoundSeatResult instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoundSeatResult instance
             */
            public static create(properties?: simplegoactor.client.IRoundSeatResult): simplegoactor.client.RoundSeatResult;

            /**
             * Encodes the specified RoundSeatResult message. Does not implicitly {@link simplegoactor.client.RoundSeatResult.verify|verify} messages.
             * @param message RoundSeatResult message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoundSeatResult, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoundSeatResult message, length delimited. Does not implicitly {@link simplegoactor.client.RoundSeatResult.verify|verify} messages.
             * @param message RoundSeatResult message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoundSeatResult, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoundSeatResult message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoundSeatResult
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoundSeatResult;

            /**
             * Decodes a RoundSeatResult message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoundSeatResult
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoundSeatResult;

            /**
             * Verifies a RoundSeatResult message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoundSeatResult message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoundSeatResult
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoundSeatResult;

            /**
             * Creates a plain object from a RoundSeatResult message. Also converts values to other types if specified.
             * @param message RoundSeatResult
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoundSeatResult, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoundSeatResult to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoundSeatResult
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a SyncSeatState. */
        interface ISyncSeatState {

            /** SyncSeatState seatIndex */
            seatIndex?: (number|null);

            /** SyncSeatState holdsCount */
            holdsCount?: (number|null);

            /** SyncSeatState holds */
            holds?: (number[]|null);

            /** SyncSeatState drawnTile */
            drawnTile?: (number|null);

            /** SyncSeatState folds */
            folds?: (number[]|null);

            /** SyncSeatState pengs */
            pengs?: (simplegoactor.client.IPengMeldInfo[]|null);

            /** SyncSeatState gangs */
            gangs?: (simplegoactor.client.IGangMeldInfo[]|null);

            /** SyncSeatState trustee */
            trustee?: (boolean|null);

            /** SyncSeatState online */
            online?: (boolean|null);
        }

        /** Represents a SyncSeatState. */
        class SyncSeatState implements ISyncSeatState {

            /**
             * Constructs a new SyncSeatState.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.ISyncSeatState);

            /** SyncSeatState seatIndex. */
            public seatIndex: number;

            /** SyncSeatState holdsCount. */
            public holdsCount: number;

            /** SyncSeatState holds. */
            public holds: number[];

            /** SyncSeatState drawnTile. */
            public drawnTile: number;

            /** SyncSeatState folds. */
            public folds: number[];

            /** SyncSeatState pengs. */
            public pengs: simplegoactor.client.IPengMeldInfo[];

            /** SyncSeatState gangs. */
            public gangs: simplegoactor.client.IGangMeldInfo[];

            /** SyncSeatState trustee. */
            public trustee: boolean;

            /** SyncSeatState online. */
            public online: boolean;

            /**
             * Creates a new SyncSeatState instance using the specified properties.
             * @param [properties] Properties to set
             * @returns SyncSeatState instance
             */
            public static create(properties?: simplegoactor.client.ISyncSeatState): simplegoactor.client.SyncSeatState;

            /**
             * Encodes the specified SyncSeatState message. Does not implicitly {@link simplegoactor.client.SyncSeatState.verify|verify} messages.
             * @param message SyncSeatState message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.ISyncSeatState, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified SyncSeatState message, length delimited. Does not implicitly {@link simplegoactor.client.SyncSeatState.verify|verify} messages.
             * @param message SyncSeatState message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.ISyncSeatState, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a SyncSeatState message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns SyncSeatState
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.SyncSeatState;

            /**
             * Decodes a SyncSeatState message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns SyncSeatState
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.SyncSeatState;

            /**
             * Verifies a SyncSeatState message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a SyncSeatState message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns SyncSeatState
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.SyncSeatState;

            /**
             * Creates a plain object from a SyncSeatState message. Also converts values to other types if specified.
             * @param message SyncSeatState
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.SyncSeatState, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this SyncSeatState to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for SyncSeatState
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomChatReq. */
        interface IRoomChatReq {

            /** RoomChatReq content */
            content?: (string|null);
        }

        /** Represents a RoomChatReq. */
        class RoomChatReq implements IRoomChatReq {

            /**
             * Constructs a new RoomChatReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomChatReq);

            /** RoomChatReq content. */
            public content: string;

            /**
             * Creates a new RoomChatReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomChatReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomChatReq): simplegoactor.client.RoomChatReq;

            /**
             * Encodes the specified RoomChatReq message. Does not implicitly {@link simplegoactor.client.RoomChatReq.verify|verify} messages.
             * @param message RoomChatReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomChatReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomChatReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomChatReq.verify|verify} messages.
             * @param message RoomChatReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomChatReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomChatReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomChatReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomChatReq;

            /**
             * Decodes a RoomChatReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomChatReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomChatReq;

            /**
             * Verifies a RoomChatReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomChatReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomChatReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomChatReq;

            /**
             * Creates a plain object from a RoomChatReq message. Also converts values to other types if specified.
             * @param message RoomChatReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomChatReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomChatReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomChatReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomChatResp. */
        interface IRoomChatResp {

            /** RoomChatResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomChatResp. */
        class RoomChatResp implements IRoomChatResp {

            /**
             * Constructs a new RoomChatResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomChatResp);

            /** RoomChatResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomChatResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomChatResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomChatResp): simplegoactor.client.RoomChatResp;

            /**
             * Encodes the specified RoomChatResp message. Does not implicitly {@link simplegoactor.client.RoomChatResp.verify|verify} messages.
             * @param message RoomChatResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomChatResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomChatResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomChatResp.verify|verify} messages.
             * @param message RoomChatResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomChatResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomChatResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomChatResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomChatResp;

            /**
             * Decodes a RoomChatResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomChatResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomChatResp;

            /**
             * Verifies a RoomChatResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomChatResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomChatResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomChatResp;

            /**
             * Creates a plain object from a RoomChatResp message. Also converts values to other types if specified.
             * @param message RoomChatResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomChatResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomChatResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomChatResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomChatPush. */
        interface IRoomChatPush {

            /** RoomChatPush senderId */
            senderId?: (number|Long|null);

            /** RoomChatPush seatIndex */
            seatIndex?: (number|null);

            /** RoomChatPush content */
            content?: (string|null);
        }

        /** Represents a RoomChatPush. */
        class RoomChatPush implements IRoomChatPush {

            /**
             * Constructs a new RoomChatPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomChatPush);

            /** RoomChatPush senderId. */
            public senderId: (number|Long);

            /** RoomChatPush seatIndex. */
            public seatIndex: number;

            /** RoomChatPush content. */
            public content: string;

            /**
             * Creates a new RoomChatPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomChatPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomChatPush): simplegoactor.client.RoomChatPush;

            /**
             * Encodes the specified RoomChatPush message. Does not implicitly {@link simplegoactor.client.RoomChatPush.verify|verify} messages.
             * @param message RoomChatPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomChatPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomChatPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomChatPush.verify|verify} messages.
             * @param message RoomChatPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomChatPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomChatPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomChatPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomChatPush;

            /**
             * Decodes a RoomChatPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomChatPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomChatPush;

            /**
             * Verifies a RoomChatPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomChatPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomChatPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomChatPush;

            /**
             * Creates a plain object from a RoomChatPush message. Also converts values to other types if specified.
             * @param message RoomChatPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomChatPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomChatPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomChatPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomQuickChatReq. */
        interface IRoomQuickChatReq {

            /** RoomQuickChatReq chatId */
            chatId?: (number|null);
        }

        /** Represents a RoomQuickChatReq. */
        class RoomQuickChatReq implements IRoomQuickChatReq {

            /**
             * Constructs a new RoomQuickChatReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomQuickChatReq);

            /** RoomQuickChatReq chatId. */
            public chatId: number;

            /**
             * Creates a new RoomQuickChatReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomQuickChatReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomQuickChatReq): simplegoactor.client.RoomQuickChatReq;

            /**
             * Encodes the specified RoomQuickChatReq message. Does not implicitly {@link simplegoactor.client.RoomQuickChatReq.verify|verify} messages.
             * @param message RoomQuickChatReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomQuickChatReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomQuickChatReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomQuickChatReq.verify|verify} messages.
             * @param message RoomQuickChatReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomQuickChatReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomQuickChatReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomQuickChatReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomQuickChatReq;

            /**
             * Decodes a RoomQuickChatReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomQuickChatReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomQuickChatReq;

            /**
             * Verifies a RoomQuickChatReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomQuickChatReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomQuickChatReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomQuickChatReq;

            /**
             * Creates a plain object from a RoomQuickChatReq message. Also converts values to other types if specified.
             * @param message RoomQuickChatReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomQuickChatReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomQuickChatReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomQuickChatReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomQuickChatResp. */
        interface IRoomQuickChatResp {

            /** RoomQuickChatResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomQuickChatResp. */
        class RoomQuickChatResp implements IRoomQuickChatResp {

            /**
             * Constructs a new RoomQuickChatResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomQuickChatResp);

            /** RoomQuickChatResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomQuickChatResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomQuickChatResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomQuickChatResp): simplegoactor.client.RoomQuickChatResp;

            /**
             * Encodes the specified RoomQuickChatResp message. Does not implicitly {@link simplegoactor.client.RoomQuickChatResp.verify|verify} messages.
             * @param message RoomQuickChatResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomQuickChatResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomQuickChatResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomQuickChatResp.verify|verify} messages.
             * @param message RoomQuickChatResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomQuickChatResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomQuickChatResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomQuickChatResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomQuickChatResp;

            /**
             * Decodes a RoomQuickChatResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomQuickChatResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomQuickChatResp;

            /**
             * Verifies a RoomQuickChatResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomQuickChatResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomQuickChatResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomQuickChatResp;

            /**
             * Creates a plain object from a RoomQuickChatResp message. Also converts values to other types if specified.
             * @param message RoomQuickChatResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomQuickChatResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomQuickChatResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomQuickChatResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomQuickChatPush. */
        interface IRoomQuickChatPush {

            /** RoomQuickChatPush senderId */
            senderId?: (number|Long|null);

            /** RoomQuickChatPush seatIndex */
            seatIndex?: (number|null);

            /** RoomQuickChatPush chatId */
            chatId?: (number|null);
        }

        /** Represents a RoomQuickChatPush. */
        class RoomQuickChatPush implements IRoomQuickChatPush {

            /**
             * Constructs a new RoomQuickChatPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomQuickChatPush);

            /** RoomQuickChatPush senderId. */
            public senderId: (number|Long);

            /** RoomQuickChatPush seatIndex. */
            public seatIndex: number;

            /** RoomQuickChatPush chatId. */
            public chatId: number;

            /**
             * Creates a new RoomQuickChatPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomQuickChatPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomQuickChatPush): simplegoactor.client.RoomQuickChatPush;

            /**
             * Encodes the specified RoomQuickChatPush message. Does not implicitly {@link simplegoactor.client.RoomQuickChatPush.verify|verify} messages.
             * @param message RoomQuickChatPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomQuickChatPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomQuickChatPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomQuickChatPush.verify|verify} messages.
             * @param message RoomQuickChatPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomQuickChatPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomQuickChatPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomQuickChatPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomQuickChatPush;

            /**
             * Decodes a RoomQuickChatPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomQuickChatPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomQuickChatPush;

            /**
             * Verifies a RoomQuickChatPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomQuickChatPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomQuickChatPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomQuickChatPush;

            /**
             * Creates a plain object from a RoomQuickChatPush message. Also converts values to other types if specified.
             * @param message RoomQuickChatPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomQuickChatPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomQuickChatPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomQuickChatPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomEmojiReq. */
        interface IRoomEmojiReq {

            /** RoomEmojiReq emojiId */
            emojiId?: (number|null);
        }

        /** Represents a RoomEmojiReq. */
        class RoomEmojiReq implements IRoomEmojiReq {

            /**
             * Constructs a new RoomEmojiReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomEmojiReq);

            /** RoomEmojiReq emojiId. */
            public emojiId: number;

            /**
             * Creates a new RoomEmojiReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomEmojiReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomEmojiReq): simplegoactor.client.RoomEmojiReq;

            /**
             * Encodes the specified RoomEmojiReq message. Does not implicitly {@link simplegoactor.client.RoomEmojiReq.verify|verify} messages.
             * @param message RoomEmojiReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomEmojiReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomEmojiReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomEmojiReq.verify|verify} messages.
             * @param message RoomEmojiReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomEmojiReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomEmojiReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomEmojiReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomEmojiReq;

            /**
             * Decodes a RoomEmojiReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomEmojiReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomEmojiReq;

            /**
             * Verifies a RoomEmojiReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomEmojiReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomEmojiReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomEmojiReq;

            /**
             * Creates a plain object from a RoomEmojiReq message. Also converts values to other types if specified.
             * @param message RoomEmojiReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomEmojiReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomEmojiReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomEmojiReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomEmojiResp. */
        interface IRoomEmojiResp {

            /** RoomEmojiResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomEmojiResp. */
        class RoomEmojiResp implements IRoomEmojiResp {

            /**
             * Constructs a new RoomEmojiResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomEmojiResp);

            /** RoomEmojiResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomEmojiResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomEmojiResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomEmojiResp): simplegoactor.client.RoomEmojiResp;

            /**
             * Encodes the specified RoomEmojiResp message. Does not implicitly {@link simplegoactor.client.RoomEmojiResp.verify|verify} messages.
             * @param message RoomEmojiResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomEmojiResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomEmojiResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomEmojiResp.verify|verify} messages.
             * @param message RoomEmojiResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomEmojiResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomEmojiResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomEmojiResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomEmojiResp;

            /**
             * Decodes a RoomEmojiResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomEmojiResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomEmojiResp;

            /**
             * Verifies a RoomEmojiResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomEmojiResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomEmojiResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomEmojiResp;

            /**
             * Creates a plain object from a RoomEmojiResp message. Also converts values to other types if specified.
             * @param message RoomEmojiResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomEmojiResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomEmojiResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomEmojiResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomEmojiPush. */
        interface IRoomEmojiPush {

            /** RoomEmojiPush senderId */
            senderId?: (number|Long|null);

            /** RoomEmojiPush seatIndex */
            seatIndex?: (number|null);

            /** RoomEmojiPush emojiId */
            emojiId?: (number|null);
        }

        /** Represents a RoomEmojiPush. */
        class RoomEmojiPush implements IRoomEmojiPush {

            /**
             * Constructs a new RoomEmojiPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomEmojiPush);

            /** RoomEmojiPush senderId. */
            public senderId: (number|Long);

            /** RoomEmojiPush seatIndex. */
            public seatIndex: number;

            /** RoomEmojiPush emojiId. */
            public emojiId: number;

            /**
             * Creates a new RoomEmojiPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomEmojiPush instance
             */
            public static create(properties?: simplegoactor.client.IRoomEmojiPush): simplegoactor.client.RoomEmojiPush;

            /**
             * Encodes the specified RoomEmojiPush message. Does not implicitly {@link simplegoactor.client.RoomEmojiPush.verify|verify} messages.
             * @param message RoomEmojiPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomEmojiPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomEmojiPush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomEmojiPush.verify|verify} messages.
             * @param message RoomEmojiPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomEmojiPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomEmojiPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomEmojiPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomEmojiPush;

            /**
             * Decodes a RoomEmojiPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomEmojiPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomEmojiPush;

            /**
             * Verifies a RoomEmojiPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomEmojiPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomEmojiPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomEmojiPush;

            /**
             * Creates a plain object from a RoomEmojiPush message. Also converts values to other types if specified.
             * @param message RoomEmojiPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomEmojiPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomEmojiPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomEmojiPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomVoiceReq. */
        interface IRoomVoiceReq {

            /** RoomVoiceReq mimeType */
            mimeType?: (string|null);

            /** RoomVoiceReq audioData */
            audioData?: (Uint8Array|null);

            /** RoomVoiceReq durationMs */
            durationMs?: (number|null);
        }

        /** Represents a RoomVoiceReq. */
        class RoomVoiceReq implements IRoomVoiceReq {

            /**
             * Constructs a new RoomVoiceReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomVoiceReq);

            /** RoomVoiceReq mimeType. */
            public mimeType: string;

            /** RoomVoiceReq audioData. */
            public audioData: Uint8Array;

            /** RoomVoiceReq durationMs. */
            public durationMs: number;

            /**
             * Creates a new RoomVoiceReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomVoiceReq instance
             */
            public static create(properties?: simplegoactor.client.IRoomVoiceReq): simplegoactor.client.RoomVoiceReq;

            /**
             * Encodes the specified RoomVoiceReq message. Does not implicitly {@link simplegoactor.client.RoomVoiceReq.verify|verify} messages.
             * @param message RoomVoiceReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomVoiceReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomVoiceReq message, length delimited. Does not implicitly {@link simplegoactor.client.RoomVoiceReq.verify|verify} messages.
             * @param message RoomVoiceReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomVoiceReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomVoiceReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomVoiceReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomVoiceReq;

            /**
             * Decodes a RoomVoiceReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomVoiceReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomVoiceReq;

            /**
             * Verifies a RoomVoiceReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomVoiceReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomVoiceReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomVoiceReq;

            /**
             * Creates a plain object from a RoomVoiceReq message. Also converts values to other types if specified.
             * @param message RoomVoiceReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomVoiceReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomVoiceReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomVoiceReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomVoiceResp. */
        interface IRoomVoiceResp {

            /** RoomVoiceResp code */
            code?: (simplegoactor.client.ErrorCode|null);
        }

        /** Represents a RoomVoiceResp. */
        class RoomVoiceResp implements IRoomVoiceResp {

            /**
             * Constructs a new RoomVoiceResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomVoiceResp);

            /** RoomVoiceResp code. */
            public code: simplegoactor.client.ErrorCode;

            /**
             * Creates a new RoomVoiceResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomVoiceResp instance
             */
            public static create(properties?: simplegoactor.client.IRoomVoiceResp): simplegoactor.client.RoomVoiceResp;

            /**
             * Encodes the specified RoomVoiceResp message. Does not implicitly {@link simplegoactor.client.RoomVoiceResp.verify|verify} messages.
             * @param message RoomVoiceResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomVoiceResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomVoiceResp message, length delimited. Does not implicitly {@link simplegoactor.client.RoomVoiceResp.verify|verify} messages.
             * @param message RoomVoiceResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomVoiceResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomVoiceResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomVoiceResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomVoiceResp;

            /**
             * Decodes a RoomVoiceResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomVoiceResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomVoiceResp;

            /**
             * Verifies a RoomVoiceResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomVoiceResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomVoiceResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomVoiceResp;

            /**
             * Creates a plain object from a RoomVoiceResp message. Also converts values to other types if specified.
             * @param message RoomVoiceResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomVoiceResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomVoiceResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomVoiceResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a RoomVoicePush. */
        interface IRoomVoicePush {

            /** RoomVoicePush senderId */
            senderId?: (number|Long|null);

            /** RoomVoicePush seatIndex */
            seatIndex?: (number|null);

            /** RoomVoicePush mimeType */
            mimeType?: (string|null);

            /** RoomVoicePush audioData */
            audioData?: (Uint8Array|null);

            /** RoomVoicePush durationMs */
            durationMs?: (number|null);
        }

        /** Represents a RoomVoicePush. */
        class RoomVoicePush implements IRoomVoicePush {

            /**
             * Constructs a new RoomVoicePush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IRoomVoicePush);

            /** RoomVoicePush senderId. */
            public senderId: (number|Long);

            /** RoomVoicePush seatIndex. */
            public seatIndex: number;

            /** RoomVoicePush mimeType. */
            public mimeType: string;

            /** RoomVoicePush audioData. */
            public audioData: Uint8Array;

            /** RoomVoicePush durationMs. */
            public durationMs: number;

            /**
             * Creates a new RoomVoicePush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns RoomVoicePush instance
             */
            public static create(properties?: simplegoactor.client.IRoomVoicePush): simplegoactor.client.RoomVoicePush;

            /**
             * Encodes the specified RoomVoicePush message. Does not implicitly {@link simplegoactor.client.RoomVoicePush.verify|verify} messages.
             * @param message RoomVoicePush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IRoomVoicePush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified RoomVoicePush message, length delimited. Does not implicitly {@link simplegoactor.client.RoomVoicePush.verify|verify} messages.
             * @param message RoomVoicePush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IRoomVoicePush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a RoomVoicePush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns RoomVoicePush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.RoomVoicePush;

            /**
             * Decodes a RoomVoicePush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns RoomVoicePush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.RoomVoicePush;

            /**
             * Verifies a RoomVoicePush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a RoomVoicePush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns RoomVoicePush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.RoomVoicePush;

            /**
             * Creates a plain object from a RoomVoicePush message. Also converts values to other types if specified.
             * @param message RoomVoicePush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.RoomVoicePush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this RoomVoicePush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for RoomVoicePush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a SendWorldSpeakerReq. */
        interface ISendWorldSpeakerReq {

            /** SendWorldSpeakerReq content */
            content?: (string|null);
        }

        /** Represents a SendWorldSpeakerReq. */
        class SendWorldSpeakerReq implements ISendWorldSpeakerReq {

            /**
             * Constructs a new SendWorldSpeakerReq.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.ISendWorldSpeakerReq);

            /** SendWorldSpeakerReq content. */
            public content: string;

            /**
             * Creates a new SendWorldSpeakerReq instance using the specified properties.
             * @param [properties] Properties to set
             * @returns SendWorldSpeakerReq instance
             */
            public static create(properties?: simplegoactor.client.ISendWorldSpeakerReq): simplegoactor.client.SendWorldSpeakerReq;

            /**
             * Encodes the specified SendWorldSpeakerReq message. Does not implicitly {@link simplegoactor.client.SendWorldSpeakerReq.verify|verify} messages.
             * @param message SendWorldSpeakerReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.ISendWorldSpeakerReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified SendWorldSpeakerReq message, length delimited. Does not implicitly {@link simplegoactor.client.SendWorldSpeakerReq.verify|verify} messages.
             * @param message SendWorldSpeakerReq message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.ISendWorldSpeakerReq, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a SendWorldSpeakerReq message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns SendWorldSpeakerReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.SendWorldSpeakerReq;

            /**
             * Decodes a SendWorldSpeakerReq message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns SendWorldSpeakerReq
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.SendWorldSpeakerReq;

            /**
             * Verifies a SendWorldSpeakerReq message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a SendWorldSpeakerReq message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns SendWorldSpeakerReq
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.SendWorldSpeakerReq;

            /**
             * Creates a plain object from a SendWorldSpeakerReq message. Also converts values to other types if specified.
             * @param message SendWorldSpeakerReq
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.SendWorldSpeakerReq, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this SendWorldSpeakerReq to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for SendWorldSpeakerReq
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a SendWorldSpeakerResp. */
        interface ISendWorldSpeakerResp {

            /** SendWorldSpeakerResp code */
            code?: (simplegoactor.client.ErrorCode|null);

            /** SendWorldSpeakerResp leftSpeakers */
            leftSpeakers?: (number|null);
        }

        /** Represents a SendWorldSpeakerResp. */
        class SendWorldSpeakerResp implements ISendWorldSpeakerResp {

            /**
             * Constructs a new SendWorldSpeakerResp.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.ISendWorldSpeakerResp);

            /** SendWorldSpeakerResp code. */
            public code: simplegoactor.client.ErrorCode;

            /** SendWorldSpeakerResp leftSpeakers. */
            public leftSpeakers: number;

            /**
             * Creates a new SendWorldSpeakerResp instance using the specified properties.
             * @param [properties] Properties to set
             * @returns SendWorldSpeakerResp instance
             */
            public static create(properties?: simplegoactor.client.ISendWorldSpeakerResp): simplegoactor.client.SendWorldSpeakerResp;

            /**
             * Encodes the specified SendWorldSpeakerResp message. Does not implicitly {@link simplegoactor.client.SendWorldSpeakerResp.verify|verify} messages.
             * @param message SendWorldSpeakerResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.ISendWorldSpeakerResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified SendWorldSpeakerResp message, length delimited. Does not implicitly {@link simplegoactor.client.SendWorldSpeakerResp.verify|verify} messages.
             * @param message SendWorldSpeakerResp message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.ISendWorldSpeakerResp, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a SendWorldSpeakerResp message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns SendWorldSpeakerResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.SendWorldSpeakerResp;

            /**
             * Decodes a SendWorldSpeakerResp message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns SendWorldSpeakerResp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.SendWorldSpeakerResp;

            /**
             * Verifies a SendWorldSpeakerResp message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a SendWorldSpeakerResp message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns SendWorldSpeakerResp
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.SendWorldSpeakerResp;

            /**
             * Creates a plain object from a SendWorldSpeakerResp message. Also converts values to other types if specified.
             * @param message SendWorldSpeakerResp
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.SendWorldSpeakerResp, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this SendWorldSpeakerResp to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for SendWorldSpeakerResp
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }

        /** Properties of a WorldSpeakerPush. */
        interface IWorldSpeakerPush {

            /** WorldSpeakerPush senderId */
            senderId?: (number|Long|null);

            /** WorldSpeakerPush senderName */
            senderName?: (string|null);

            /** WorldSpeakerPush content */
            content?: (string|null);

            /** WorldSpeakerPush timestampMs */
            timestampMs?: (number|Long|null);
        }

        /** Represents a WorldSpeakerPush. */
        class WorldSpeakerPush implements IWorldSpeakerPush {

            /**
             * Constructs a new WorldSpeakerPush.
             * @param [properties] Properties to set
             */
            constructor(properties?: simplegoactor.client.IWorldSpeakerPush);

            /** WorldSpeakerPush senderId. */
            public senderId: (number|Long);

            /** WorldSpeakerPush senderName. */
            public senderName: string;

            /** WorldSpeakerPush content. */
            public content: string;

            /** WorldSpeakerPush timestampMs. */
            public timestampMs: (number|Long);

            /**
             * Creates a new WorldSpeakerPush instance using the specified properties.
             * @param [properties] Properties to set
             * @returns WorldSpeakerPush instance
             */
            public static create(properties?: simplegoactor.client.IWorldSpeakerPush): simplegoactor.client.WorldSpeakerPush;

            /**
             * Encodes the specified WorldSpeakerPush message. Does not implicitly {@link simplegoactor.client.WorldSpeakerPush.verify|verify} messages.
             * @param message WorldSpeakerPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encode(message: simplegoactor.client.IWorldSpeakerPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Encodes the specified WorldSpeakerPush message, length delimited. Does not implicitly {@link simplegoactor.client.WorldSpeakerPush.verify|verify} messages.
             * @param message WorldSpeakerPush message or plain object to encode
             * @param [writer] Writer to encode to
             * @returns Writer
             */
            public static encodeDelimited(message: simplegoactor.client.IWorldSpeakerPush, writer?: $protobuf.Writer): $protobuf.Writer;

            /**
             * Decodes a WorldSpeakerPush message from the specified reader or buffer.
             * @param reader Reader or buffer to decode from
             * @param [length] Message length if known beforehand
             * @returns WorldSpeakerPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): simplegoactor.client.WorldSpeakerPush;

            /**
             * Decodes a WorldSpeakerPush message from the specified reader or buffer, length delimited.
             * @param reader Reader or buffer to decode from
             * @returns WorldSpeakerPush
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            public static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): simplegoactor.client.WorldSpeakerPush;

            /**
             * Verifies a WorldSpeakerPush message.
             * @param message Plain object to verify
             * @returns `null` if valid, otherwise the reason why it is not
             */
            public static verify(message: { [k: string]: any }): (string|null);

            /**
             * Creates a WorldSpeakerPush message from a plain object. Also converts values to their respective internal types.
             * @param object Plain object
             * @returns WorldSpeakerPush
             */
            public static fromObject(object: { [k: string]: any }): simplegoactor.client.WorldSpeakerPush;

            /**
             * Creates a plain object from a WorldSpeakerPush message. Also converts values to other types if specified.
             * @param message WorldSpeakerPush
             * @param [options] Conversion options
             * @returns Plain object
             */
            public static toObject(message: simplegoactor.client.WorldSpeakerPush, options?: $protobuf.IConversionOptions): { [k: string]: any };

            /**
             * Converts this WorldSpeakerPush to JSON.
             * @returns JSON object
             */
            public toJSON(): { [k: string]: any };

            /**
             * Gets the default type url for WorldSpeakerPush
             * @param [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns The default type url
             */
            public static getTypeUrl(typeUrlPrefix?: string): string;
        }
    }
}
