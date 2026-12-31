package configcenter

import (
	"fmt"
	"os"
	"path/filepath"
	"strings"

	configdata "simplegoactor/server/config"
)

/*
功能: readLocalOrEmbedYAML 按外部目录优先、embed.FS 兜底顺序读取 YAML 文件原文
*/
func readLocalOrEmbedYAML(configDir string, dataID string) (string, string, error) {
	candidates := make([]string, 0, 3)
	if trimmedDir := strings.TrimSpace(configDir); trimmedDir != "" {
		candidates = append(candidates, filepath.Join(trimmedDir, dataID))
	}
	candidates = append(candidates,
		filepath.Join("config", dataID),
		filepath.Join("..", "config", dataID),
	)
	for _, candidate := range candidates {
		if rawBytes, err := os.ReadFile(candidate); err == nil {
			return string(rawBytes), ConfigSourceLocal, nil
		}
	}

	embeddedBytes, err := configdata.EmbeddedConfigFS.ReadFile(dataID)
	if err != nil {
		return "", "", fmt.Errorf("config %s not found in local dir or embedded fs: %w", dataID, err)
	}
	return string(embeddedBytes), ConfigSourceEmbed, nil
}
