package mongo

import (
	"reflect"
	"strings"
)

const dbStructPkgPrefix = "simplegoactor/server/common/db" //数据库持久化结构体所在包路径前缀

/*
功能: isManagedDBStruct 判断目标类型是否属于本项目 common/db 持久化结构体
*/
func isManagedDBStruct(structType reflect.Type) bool {
	pkgPath := structType.PkgPath()
	return pkgPath == dbStructPkgPrefix || strings.HasPrefix(pkgPath, dbStructPkgPrefix+"/")
}

/*
功能: parseExactBsonTag 解析结构体字段的 bson tag（无显式名称时原样保留 Go 字段名）
*/
func parseExactBsonTag(structField reflect.StructField) (bsonName string, omitEmpty bool, skip bool) {
	rawTag := structField.Tag.Get("bson")
	if rawTag == "-" {
		return "", false, true
	}
	bsonName = structField.Name
	if rawTag == "" {
		return bsonName, false, false
	}
	parts := strings.Split(rawTag, ",")
	if parts[0] != "" {
		bsonName = parts[0]
	}
	for index := 1; index < len(parts); index++ {
		if parts[index] == "omitempty" {
			omitEmpty = true
		}
	}
	return bsonName, omitEmpty, false
}

/*
功能: isEmptyFieldValue 判断字段值在 omitempty 语义下是否为空
*/
func isEmptyFieldValue(fieldVal reflect.Value) bool {
	switch fieldVal.Kind() {
	case reflect.Array, reflect.Map, reflect.Slice, reflect.String:
		return fieldVal.Len() == 0
	default:
		return fieldVal.IsZero()
	}
}
